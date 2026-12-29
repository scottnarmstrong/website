---
title: Anomalous diffusion by fractal homogenization
date: 2023-05-08T11:08:20
categories:
  - Announcements
wordpress_id: 576
---

[Vlad Vicol](https://cims.nyu.edu/~vicol/) and I have just uploaded our paper “[Anomalous diffusion by fractal homogenization](https://arxiv.org/abs/2305.05048)” to the arxiv. It contains results previously announced last June at the “[Probability and Mathematical Physics](https://www.helsinki.fi/en/conferences/probability-and-mathematical-physics/programme-and-videos)” conference in Helsinki and in subsequent seminar talks by both of us since then. (A recording of my Helsinki talk can be found [here](https://www.helsinki.fi/fi/unitube/video/cc39fb1b-4171-48dd-ae3e-b2c7dbbd5ae4).) 

In this post I’m going to give an informal summary of the results in the paper and the motivation behind them.  

## What is “anomalous diffusion”?

Consider the initial-value problem for an advection-diffusion equation

$$
\left\{ \begin{aligned} & \partial_t \theta^\kappa - \kappa \Delta \theta^\kappa + \mathbf{b}(t,x) \cdot \nabla \theta^\kappa = 0  &   \text{in} & \ (0,\infty) \times \mathbb{T}^d\,, \\ & \theta^\kappa(0,\cdot) = \theta_0 & \mbox{on}  & \ \mathbb{T}^d\,. \end{aligned} \right.
\label{eq:advection-diffusion}
$$

The vector field $\mathbf{b}(t,x)$ is assumed to be a divergence-free vector field,

$$
\nabla\cdot \mathbf{b}(t,\cdot) =0\,, \quad \forall t\in (0,\infty)\,,
\label{eq:divergence-free}
$$

and we think of it as the velocity of an (incompressible) fluid. The solution $\theta^\kappa$ of this equation is “the scalar.” It is quantity, like temperature or the concentration of a dye, which diffuses in the fluid and is also advected by the fluid flow. The given parameter $\kappa>0$ governs the rate of diffusion of the scalar in the fluid on infinitesimal scales. In the fluids context, this equation is sometimes called the “passive scalar equation” because the scalar is “passive” in that it is advected by the fluid flow, but does not affect the flow.

We are interested in the case that $\kappa$ is very small. If the vector field is nice enough—for instance, if it is Lipschitz continuous in the space variable $x$—then solutions of the equation \eqref{eq:advection-diffusion} will converge as $\kappa \downarrow 0$ to the unique solution of the first-order transport equation

$$
\partial_t \theta^0+ \mathbf{b}(t,x) \cdot \nabla \theta^0 = 0 \quad \text{in} \ (0,\infty) \times \mathbb{T}^d\,.
\label{eq:transport}
$$

The solution of \eqref{eq:transport} is unique because the ODE trajectories $\dot{X} = \mathbf{b}(t,X)$ are well-defined by the assumed Lipschitz continuity of $x\mapsto \mathbf{b}(t,x)$ and the [Picard-Lindelöf theorem](https://en.wikipedia.org/wiki/Picard%E2%80%93Lindel%C3%B6f_theorem).

The $L^2$ norm of the scalar $\theta^\kappa(t,\cdot)$ is monotone decreasing in $t$, and in fact its time derivative can be computed explicitly, using the equation \eqref{eq:advection-diffusion} and the incompressibility condition \eqref{eq:divergence-free}. We have:

$$
\partial_t \int_{\mathbb{T}^d} | \theta^\kappa(t,x) |^2\,dx = - 2\kappa \int_{\mathbb{T}^d} | \nabla \theta^\kappa(t,x) |^2\,dx\,.
$$

The transport equation meanwhile preserves all $L^p$ norms of its solution in time, because the flows of the vector field are measure-preserving. Therefore the convergence $\theta^\kappa \to \theta^0$ in $L^2$ implies that the *dissipation of scalar variance* vanishes in the limit $\kappa \to 0$:

$$
\lim_{\kappa \downarrow 0} \,\kappa\! \int_{(0,1) \times \mathbb{T}^d} | \nabla \theta^\kappa(t,x) |^2\,dx\,dt = 0\,.
$$

If the vector field $\mathbf{b}(t,x)$ is rougher than Lipschitz in space, the dissipation of scalar variance may fail to vanish in the limit of small $\kappa$. We say that the advection-diffusion equation exhibits *anomalous dissipation of scalar variance* if

$$
\limsup_{\kappa \downarrow 0} \,\kappa\! \int_{(0,1) \times \mathbb{T}^d} | \nabla \theta^\kappa(t,x) |^2\,dx\,dt > 0\,.
$$

This is also called *anomalous diffusion*.

## Why is anomalous diffusion interesting?

According to physicists, anomalous diffusion is a signature of (passive scalar) turbulence, and should be expected of vector fields $\mathbf{b}(t,x)$ which have certain properties of a turbulent fluid. The story they tell is about the flow of energy across length scales, from large scales to small scales. If $\kappa$ is very small, then the vector field is dominant on all length scales above a very small scale (called the *inertial scale*).

What is supposed to happen is that the wiggles in the vector field interact with wiggles in the scalar, which creates wiggles in the scalar on a scale one order of magnitude smaller. These wiggles then interact again with the wiggles in the vector field on that scale, and the process repeats over and over. This process does not reduce the $L^2$ norm of the scalar, because the vector field is divergence-free. But, eventually, the scalar develops wiggles on the inertial scale, where the diffusion term $\kappa \Delta$ can destroy them. This results in a loss of $L^2$ norm, and the incredible prediction is that it should happen by time $t=1$ no matter how small $\kappa$ is! 

The picture of energy moving into small scales due to advection (called an [energy cascade](https://en.wikipedia.org/wiki/Energy_cascade)) before finally being destroyed by viscosity is core to phenomenological theories of turbulence. It is also a very old idea, famously summarized in 1922 in a poem by Richardson:

::: poem
*Big whirls have little whirls*\
*that feed on their velocity,*\
*And little whirls have lesser whirls*\
*and so on to viscosity.*
:::

The version of this idea discussed above is the passive scalar version of this concept, which is perhaps simpler to analyze since the solution $\theta^\kappa$ is decoupled from the vector field $\mathbf{b}$.

It turns out to be very difficult to formalize this physical intuition, due to the large number of interacting scales. In fact, the mathematical theory is so far behind the physics that we have very few *examples* of vector fields which exhibit anomalous diffusion, and the examples we do have are quite limited. 

## The main result of the paper

The goal of our work is to develop new analytic tools for proving anomalous diffusion. In this first paper, we build an explicit vector field which exhibits anomalous diffusion for every ($H^1$) initial datum $\theta_0$. The vector field is not the solution of a fluid equation, but has “fluid-like” properties and competes with other models of “synthetic turbulence”. The picture of the cascade is apparent in our proof, which is a renormalization-group like argument in which we coarse-grain the equation, scale-by-scale, starting from the smallest scales. As we go up the scales, the *renormalized diffusivities* increase until they are of order one on the largest macroscopic scale (also of order one). This implies the diffusive anomaly. 

This renormalization perspective is very old—in fact, the idea goes back to the 19th century! (See Section 9.6 of [Frisch’s book](https://doi.org/10.1017/CBO9781139170666) for a very informative discussion of this.) But, it has never been made into a mathematical proof before, presumably due to the technical difficulty in doing so. We managed to accomplish this using techniques from quantitative homogenization, which is how we pass from one scale to the next. The arguments in our paper are indeed quite long and technically demanding, but we hope they serve as a “proof of concept” that it is possible to formalize a cascade due to advection, and that homogenization/renormalization methods are good analytic tools for doing so.

Here is a more precise version of our main result. 

::: theorem
**Theorem (A.-Vicol 2023)**  Let $d\geq 2$ and $\alpha \in (0, \frac{1}{3})$. There exists a vector field $\mathbf{b}: [0,1] \times \mathbb{T}^d \to \mathbb{R}^d$ which belongs to $C^0_tC^{\alpha}_x \cap C^{\alpha}_t C^0_x$ and a subsequence $\{ \kappa_j \}_{j\in\mathbb{N}}$ with $\kappa_j \downarrow 0$ such that, for every mean-zero initial datum $\theta_0 \in H^1(\mathbb{T}^d)$, the (unique, classical) solutions of the initial-value problem \eqref{eq:advection-diffusion} with $\kappa=\kappa_j$ satisfy

$$
\inf_{j\in\mathbb{N}}\kappa_j \int_{(0,1) \times \mathbb{T}^d}|\nabla \theta^{\kappa_j} (t,x) |^2\,dx\,dt \geq \rho^2 \int_{(0,1) \times \mathbb{T}^d} | \theta_0 (t,x) |^2\,dx\,dt\,,
\label{eq:main-bound}
$$

where $\rho=\rho(\theta_0)>0$ depends only on the ratio $\| \theta_0 \|_{L^2(\mathbb{T}^d)} / \| \nabla \theta_0 \|_{L^2(\mathbb{T}^d)}$.  
:::

## How this fits into the existing literature

There are two kinds of previous results of which we are aware. 

The first is the *Kraichnan model*, introduced by [Kraichnan in 1968](https://doi.org/10.1063/1.1692063), in which the vector field $\mathbf{b}(t,x)$ is taken to be a Gaussian random field which is white-in-time (no correlations) and colored-in-space (correlations decay like a certain power of the distance). This model allows for certain exact computations on the statistics of the scalar, and due to this it has been extensively studied, and anomalous diffusion was proved by [Bernard, Gawedzki, and Kupiainen (1998)](https://doi.org/10.1023/A:1023212600779). The downside is that while the white-in-time behavior is needed for the exact computations, this is not a very physical assumption. In fact, it is probably responsible for the whole diffusion anomaly. Indeed, a vector field which is very rough in time almost acts like a forcing term, so that the equation roughly looks like $\dot{X} = \dot{W}$, and so it is not hard to see why this should create diffusive behavior (which is perhaps not as anomalous after all). 

The second set of results are much more recent. It began with the work of [Drivas, Elgindi, Iyer and Jeong (2019)](https://arxiv.org/abs/1911.03271), who gave the first example of an initial datum and a vector field—which is at least continuous in space and a function in time (as opposed to a distribution)—and admits anomalous diffusion. Their example is deterministic. The idea is to have shear flows which alternative between horizontal and vertical, and focus and intensify up to a “blow-up time” $t=1$, when all the anomalous diffusion happens. Notably, their construction works for any $\alpha < 1$, which means that the vector field may be almost Lipschitz, a sharp result.

This example was modified and extended in recent papers by [Colombo, Crippa, and Sorella (2022)](https://arxiv.org/abs/2207.06833) and [Brue and De Lellis (2022)](https://arxiv.org/abs/2207.06301). These papers used a similar construction and furthered the analysis of [DEIJ] in several ways. The first work [CCS] proves a $C^{0,(1-\alpha)/2-\delta}_x$ estimate ($\delta>0$ is tiny) for the scalar $\theta^\kappa$ which is uniform along the subsequence $\kappa_j \downarrow 0$ which has the anomaly. This is not a regularity estimate per se, since the scalar is constructed with the vector field, but it is valid for the whole range $\alpha < 1$. In [BDL], the passive scalar equation is essentially embedded into a Navier-Stokes equation with forcing by adding an extra dimension (with the forcing being what you get when you plug the vector field into the Navier-Stokes operator), leading to results in the direction of “anomalous dissipation for forced Navier-Stokes.” 

In each of these works, the spatial cascade is not present in the sense that only one scale is active in both the vector field and the scalar, at each time. Moreover, the anomalous diffusion is not known to hold for all initial data, or even all sufficiently smooth data, since the scalar is constructed at the same time as the vector field.

(A more complete and systematic review of the literature is presented in Section 1.1 of our paper.)

## Construction of the vector field and proof of the theorem

We give an extensive overview of the main ideas in the proof of the above theorem in the introduction of our paper (see Section 1.2). But let’s quickly review the ideas here. 

The vector field $\mathbf{b}(t,x)$ constructed in the above theorem is explicit and has a fractal-like structure. We give the construction only in dimension $d=2$ because two-dimensional notation is simpler and more convenient (the result in higher dimensions is not more difficult). We take constant-in-time shear flows and alternate the direction of the flow (between horizontal and vertical) in time as our “base fractal” and we insert these into the the vector field along a sequence of scales $\varepsilon_m \downarrow 0$, one at a time. This gives a sequence $\{ \mathbf{b}_m \}_{m\in\mathbb{N}}$ of smooth vector fields, and we eventually define $\mathbf{b} = \lim_{m\to \infty} \mathbf{b}_m$.

These are defined recursively (roughly) as follows. Having defined $\mathbf{b}_0,\ldots,\mathbf{b}_{m-1}$, we define $\mathbf{b}_m$ by adding to $\mathbf{b}_{m-1}$ a copy of the alternating shear flow, dilated so that it lives on scale $\varepsilon_m$, after composing it with the inverse of the flow of the vector field $\mathbf{b}_{m-1}$. We choose the size of the shear flows to be $\varepsilon_m^{\alpha}$, which is consistent with $\mathbf{b}$ belonging to $C^{\alpha}_x$. The vector field $\mathbf{b}_m$ has shear flows active on each of length scales $\varepsilon_0 > \varepsilon_1 > \cdots > \varepsilon_m$, but no smaller scales, and it is essentially the vector field $\mathbf{b}$ with all wiggles below $\varepsilon_m$ erased.  

To prove that the vector field $\mathbf{b}(t,x)$ we have constructed exhibits anomalous diffusion for the corresponding passive scalar equation, we construct an increasing sequence $\{ \kappa_m \}_{m\in\mathbb{N}}$ of “renormalized diffusivities” such that the equation

$$
\partial_t \theta_m - \kappa_m \Delta \theta_m + \mathbf{b}_m \cdot \nabla \theta_m =0
$$

*homogenizes* to the equation

$$
\partial_t \theta_{m-1} - \kappa_{m-1} \Delta \theta_{m-1} + \mathbf{b}_{m-1} \cdot \nabla \theta_{m-1} =0.
$$

In other words, the equation for $\theta_{m}$ is effectively the same as the one for $\theta_{m-1}$: the effect of the wiggles at scale $\varepsilon_m$ in the vector field $\mathbb{b}_m$ is to *increase the (effective or renormalized) diffusivity* from $\kappa_m$ to $\kappa_{m-1}$. This is due to the enhancement of diffusivity due to advection, which is a well-studied topic in homogenization theory. The sequence $\{ \kappa_m \}$ satisfies a recurrence relation which is based on the enhancement due to a single shear flow (with one active scale). Each number $\kappa_m$ represents the diffusivity acting on scale $\varepsilon_m$, and is analogous to what is called “eddy diffusivity” in fluids. In this way, our argument can be considered a renormalization group-type argument. 

Until now, homogenization theory has mainly been used to study situation in which there are two scales which are asymptotically well-separated. What makes our work different is that we have infinitely many active scales, which are not well-separated, and must be homogenized one-by-one in a “homogenization cascade.” This requires a quantitative argument which, even though the shear flows are perturbations of periodic functions, is quite involved. 

## Ongoing work

There are more results that we have announced in our talks than are contained in this paper, and there is a second paper on the way which we are writing jointly with [Keefer Rowan](https://cims.nyu.edu/~kjr9750/). In this forthcoming paper, we will prove certain uniform regularity estimates on the scalar $\theta^\kappa$ which have importance implications for the understanding of the behavior of the scalar on all length scales. In particular, we prove that, for any $\delta>0$, the vector field can be constructed in such a way that the scalar $\theta^\kappa$ belongs to $C^{0,(1-\alpha)/2 - \delta}$ uniformly along the subsequence $\{ \kappa_j \}$ which witnesses the diffusion anomaly. This is sharp in the sense that regularity better than $C^{0,(1-\alpha)/2}$ would imply no diffusive anomaly by the commutator estimate of [Constantin, E, and Titi (1994)](https://doi.org/10.1007/BF02099744). It can be thought of as a uniform ($L^\infty$ type) upper bound to match the lower bound given by \eqref{eq:main-bound}.

This uniform Hölder estimate allows us to understand that fine structure of the parabolic Green function for the advection-diffusion operator on smaller time and length scales, which has other important consequences. For instance, we learn that the condition on the initial condition $\theta_0$ can be relaxed from $H^1$ to $L^2$ and that the number $\rho$ in \eqref{eq:main-bound} is actually universal, and does not depend on $\theta_0$.
