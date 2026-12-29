---
title: Autoformalization is now very easy
date: 2026-10-04T17:09:58
categories:
  - Math formalization
topics:
  - Lean formalization
wordpress_id: 1025
---

In the last six months, autoformalization of research-level mathematics has gone from *possible* to *easy.* Back in early April, when Julia Kempe and I finished [formalizing De Giorgi-Nash-Moser](/2026/04/formalizing-de-giorgi-nash-moser-theory-in-lean/) theory in lean, I did not expect autoformalization to progress quickly enough that I would be formalizing my own research articles by the end of the year. I certainly did not expect it would be so easy. 

In the last 2-3 weeks, with collaborators, I’ve lean formalized the following:

- the [Caffarelli-Kohn-Nirenberg theorem](https://onlinelibrary.wiley.com/doi/10.1002/cpa.3160350604) on partial regularity of solutions of three-dimensional incompressible Navier–Stokes equations, and existence of Leray weak solutions (roughly 48 hours, 414k lines of code, [link](https://github.com/scottnarmstrong/CaffarelliKohnNirenberg))
- the [Escauriaza-Seregin-Šverák](https://www.mathnet.ru/php/archive.phtml?wshow=paper&jrnid=rm&paperid=609&option_lang=eng) and Ladyzhenskaya-Prodi-Serrin regularity theorems for the three-dimensional incompressible Navier–Stokes equations (roughly 48 hours, 208k loc, [link](https://github.com/scottnarmstrong/EscauriazaSereginSverak))
- my (145-page) [paper with Vicol](https://link.springer.com/article/10.1007/s40818-024-00189-6) on anomalous diffusion by iterated quantitative homogenization (about 36 hours, 270k loc, [link](https://github.com/scottnarmstrong/AVAnomalousDiffusion))
- the [paper by Constantin, Ignatova and Vicol](https://arxiv.org/abs/2609.20803) on the regularity of asymptotically axisymmetric solutions to the 3D Navier-Stokes equations with analytic forcing, which shows that the blow-up solution with smooth forcing term constructed by OpenAI cannot be improved to analytic forcing (1-2 days, 87k loc, [link](https://github.com/scottnarmstrong/CIVAxisymmetric/))
- the last paper we posted, [joint with Kuusi and Loher](https://arxiv.org/abs/2609.27647), on high contrast homogenization (381k loc, [link](https://github.com/scottnarmstrong/HighContrastHomogenization/))
- two more papers of mine that will hit arxiv soon, both fully formalized (one of which is more than 1 million loc)

In the words of a great American president, *I chose to do these things not because they were hard, but because they were easy*.

Recently I have found that the more that I insist that lean autoformalization is easy, the more disbelief I encounter. People think I’m humblebragging or something. So in this post I want to explain exactly how to do it. First of all, **I am making [my skill files](https://github.com/scottnarmstrong/LeanAutoformalizationSkills) public.** These are the files which tell your LLM agents exactly what to do, including how to organize a large lean project. I have put them in a github repo which I will keep updated as things evolve: find it [here](https://github.com/scottnarmstrong/LeanAutoformalizationSkills).

**The Setup.** You will need either a Claude Pro Max or a ChatGPT Pro account — the \$200 version, and ideally both. You will need a [github](https://github.com/) account. Start a new directory and github repository and dump the written mathematical material you want to formalize in there. Make sure the repository is set to “private” and describe to your agent what you want to do. Let’s assume you want to formalize a particular theorem. Then it’s best to have several different accounts of the theorem, for instance several papers and/or books, if available. You will need to install your CLI (i.e. claude code and/or codex), which I would suggest running from a terminal window. You should open it and ask your agent to install my lean skills files (just point it to my [repo](https://github.com/scottnarmstrong/LeanAutoformalizationSkills)) and the latest version of the lean compiler and mathlib. This may take some time. 

**Tmux.** I also strongly suggest using [tmux](https://github.com/tmux/tmux/wiki) to control your sessions and running them on a server. This allows you to log in to your server (using ssh from your laptop) and launch agents, and then close the laptop and walk away and the agents keep running.  Again, ask your agent to set this up for you and explain how to use it. I promise it is worth it, but if you don’t want to use this, then you can use the codex or claude code apps, or vscode, or whatever.

**Launching the lean project**. What I do is open claude code in the directory of my new github repo (inside a tmux shell as usual). I set the agent to Opus 5.5 (xhigh effort). Then I usually make a prompt like this: 

::: prompt
You are the orchestrator for our lean formalization project – the goal is to formalize the Caffarelli-Kohn-Nirenberg theorem on the partial regularity of suitable weak solutions of 3d Navier-Stokes. We have placed several papers in the /sources subfolder, these have different proofs of the theorem. We need to find the best proof which is most convenient for formalization. This will be your first task. Please launch a codex agent in yolo mode (in a tmux shell) set to GPT 6 Astra (high effort) to do the research on the best proof, and audit its findings with an Opus (high) subagent. Then have a Sonnet subagent write a detailed MD file (“blueprint.md”) with the proof outline. Let me know if you have questions before you begin. 
:::

If you already have a decent paper you want to just formalize and don’t need a “blueprint” you can skip this prompt and go to the following.

::: prompt
You are the orchestrator for our lean formalization project – the goal is to formalize the Caffarelli-Kohn-Nirenberg theorem on the partial regularity of suitable weak solutions of 3d Navier-Stokes (based on blueprint.md). You will use up to four Sonnet subagents at a time, and can use up to eight GPT 6 Luna (xhigh effort) subagents in a tmux shell. Audits should be done by Sonnet, and if there is a particularly difficult part of the code to write you can upgrade up to 2 of the Lunas at any time to GPT 6.1 Sol (medium). Please read the lean orchestration skill files and the dependency graph skill files and make a detailed plan to launch the project. Let me know if you have any questions before you begin. 
:::

I have both Claude and ChatGPT subscriptions (several in fact), and I use them both to do lean formalization, as you can see. The models are changing very rapidly and which ones I am using for the “subagent/minions” are also changing all the time, but as of this writing I am using mostly Luna and Sonnet for writing the lean. This is because Luna is very cheap, and about 80% of it gets done correctly. The smarter Sonnet and Sol will clean up the problems they cause by being too stupid. 

(In this setup I’m allowing up to 12 subagents. To use so many agents you need to make sure you have enough CPUs and memory, because these agents will start compiling lean in parallel. I do this on a server with many CPUs and even one or two large lean projects can throttle the machine. So keep an eye on this, or else use fewer agents.)

What will happen now is the orchestrating agent will manage the construction of a dependency graph – a map of the whole proof in which statements are nodes and ordered edges are the implications. The most important statements – not just the main theorems but also the key propositions and lemmas – will be written in lean and “frozen” so that the agents cannot change them again. This freezing process is elaborate, but automated (the orchestrator will do it, following the skill files). The statements have to be written in lean, audited several times by different agents, etc, and finally they will be presented to you the human for approval. In practice, the agents almost never mess up the statements, but this is the point where you can ensure they do not. Once you “approve” the agents will freeze the statements, and put a “sorry” for the proof. Things are set up in such a way that the only permitted sorries are the ones for the frozen statements. 

Once the dependency graph is done and polished, the orchestrating agent will launch subagents to write the proofs. When the proof of a frozen statement is finished, there is a two-key system whereby first the frozen node is “sealed” (the orchestrator checks that yes, replacing the sorry with the proof actually compiles and yes, the theorem statement has not changed) and then re-audited (an agent checks the statement against the latex or md files one more time to make sure it is faithful) and upgraded to PROVED. 

Now you wait until your agent says that all nodes are PROVED. Check back from time to time to make sure nothing is going wrong, and because the orchestrating agent may have questions for you. For instance, maybe they found an error in the informal writing (latex file) and need to tell you that they need to rewrite one of the frozen nodes. You will have to re-approve that. Other things can also go wrong: maybe there is a really hard lemma and a Luna has been struggling for five hours and every other agent is blocked waiting for that, and you should intervene and say “hey please put a Sol (or Sonnet) on that important lemma.” 

That’s basically it. Depending on how hard your formalization project is, you now just have to wait. The models are good enough that with the detailed skill files, the whole project should more or less take care of itself without too much intervention.  

**Finishing up.** Once the agents report that “all frozen nodes are PROVED” you are not yet done. Because most likely your repo is a mess, 20% of the code is “dead code” (meaning it’s lemma fragments that are not used anywhere, the agents do not delete their abortive attempts) and some of your lean code will not compile nicely. So then you have to send the following prompt to clean things up: 

::: prompt
Excellent news! Congratulations on finishing the theorem formalization. Now we turn to code cleanup. I want you to first do a dead code sweep, followed by an elaboration test (use the elab test skill file), and elaboration cleanup pass (use the skill file) followed by a second elaboration test. Give me detailed before/after reports on elaboration. 
:::

If you plan to publish your repository, then I would suggest making a public mirror of your private repo and telling the agent that you want to prepare for public release (there is a skill file for that) and your agent will take care of it. There is even a skill file for prepping your repo for [Palomar submission](https://palomar-registry.org/). 

If I have left anything out, please tell me in the comments!
