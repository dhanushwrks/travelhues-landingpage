import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let started = false;

function revealHero() {
	document.querySelectorAll<HTMLElement>(".js-hero-item").forEach((el) => {
		el.style.opacity = "1";
		el.style.transform = "none";
	});
}

export function initMotion() {
	if (started) return;
	started = true;

	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduced) return;

	gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

	const heroItems = gsap.utils.toArray<HTMLElement>(".js-hero-item");
	if (heroItems.length) {
		gsap.fromTo(
			heroItems,
			{ opacity: 0, y: 18 },
			{
				opacity: 1,
				y: 0,
				duration: 0.72,
				stagger: 0.07,
				ease: "power2.out",
				delay: 0.05,
			},
		);
	}

	const dash = document.querySelector("#flight-dash");
	if (dash instanceof SVGGeometryElement) {
		const length = dash.getTotalLength();
		gsap.set(dash, { strokeDasharray: `2 9`, strokeDashoffset: length });
		gsap.to(dash, {
			strokeDashoffset: 0,
			duration: 2.1,
			ease: "power1.inOut",
			delay: 0.25,
		});
	}

	const plane = document.querySelector("#flight-plane");
	if (plane) {
		const flight = gsap.to(plane, {
			duration: 9,
			repeat: -1,
			ease: "none",
			motionPath: {
				path: "#flight-path",
				align: "#flight-path",
				alignOrigin: [0.5, 0.5],
				autoRotate: true,
			},
		});
		ScrollTrigger.create({
			trigger: "#hero-route",
			start: "top bottom",
			end: "bottom top",
			onToggle: (self) => {
				if (self.isActive) flight.play();
				else flight.pause();
			},
		});
	}

	document.querySelectorAll<HTMLElement>(".js-reveal").forEach((group) => {
		const items = group.querySelectorAll<HTMLElement>(".js-reveal-item");
		const targets = items.length ? items : [group];
		gsap.from(targets, {
			y: 22,
			opacity: 0,
			duration: 0.7,
			stagger: 0.09,
			ease: "power2.out",
			scrollTrigger: {
				trigger: group,
				start: "top 86%",
				once: true,
			},
		});
	});

	gsap.from(".pillar-icon", {
		scale: 0.84,
		rotate: -6,
		duration: 0.55,
		stagger: 0.1,
		ease: "power2.out",
		scrollTrigger: {
			trigger: "#pillars",
			start: "top 82%",
			once: true,
		},
	});

	const steps = gsap.utils.toArray<HTMLElement>(".js-step");
	if (steps.length) {
		gsap.from(steps, {
			y: 28,
			opacity: 0,
			stagger: 0.28,
			ease: "none",
			scrollTrigger: {
				trigger: "#how",
				start: "top 72%",
				end: "center 42%",
				scrub: 0.45,
			},
		});
	}

	const stepLine = document.querySelector("#step-line");
	if (stepLine instanceof SVGGeometryElement) {
		const length = stepLine.getTotalLength() || 100;
		gsap.set(stepLine, { strokeDasharray: length, strokeDashoffset: length });
		gsap.to(stepLine, {
			strokeDashoffset: 0,
			ease: "none",
			scrollTrigger: {
				trigger: "#how",
				start: "top 72%",
				end: "center 42%",
				scrub: 0.45,
			},
		});
	}

	gsap.utils.toArray<HTMLElement>(".js-motif").forEach((motif) => {
		const distance = Number(motif.dataset.parallax || 24);
		gsap.to(motif, {
			y: distance,
			ease: "none",
			scrollTrigger: {
				trigger: motif.parentElement,
				start: "top bottom",
				end: "bottom top",
				scrub: true,
			},
		});
	});

	const counter = document.querySelector<HTMLElement>("[data-count]");
	if (counter) {
		const target = Number(counter.dataset.count || "0");
		const state = { value: 0 };
		gsap.to(state, {
			value: target,
			duration: 1.4,
			ease: "power1.out",
			scrollTrigger: {
				trigger: counter,
				start: "top 82%",
				once: true,
			},
			onStart: () => {
				state.value = 0;
				counter.textContent = "0";
			},
			onUpdate: () => {
				counter.textContent = String(Math.round(state.value));
			},
		});
	}

	window.setTimeout(revealHero, 2400);
}
