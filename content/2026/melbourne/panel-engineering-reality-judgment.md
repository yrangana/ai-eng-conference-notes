---
title: "Panel: Engineering Reality"
speakers: "AJ Fisher (Technologist & Writer, ajfisher.me); Dave Hall (Principal Consultant, Dave Hall Consulting); Krishna kanth Mundada (Software Engineer, Versent); Andy Kelk (Fractional CTO, Self Employed)"
day: 2
date: 2026-06-04
time: "13:30"
duration: 25
room: "Leadership"
summary: "Judgment about where AI fits is built bottom-up through guarded experimentation, and works best in small, talent-dense teams close to the customer."
topics: ["people"]
highlight: false
officialPage: "https://webdirections.org/ai-engineer-melbourne-26/speakers/aj-fisher.php"
slides: "/2026/melbourne/slides/panel-engineering-reality-judgment/"
slideCount: 4
partlyFromCaptions: false
links: [{"name": "AJ Fisher", "linkedin": ""}, {"name": "Dave Hall", "linkedin": ""}, {"name": "Krishna kanth Mundada", "linkedin": ""}, {"name": "Andy Kelk", "linkedin": ""}]
---
## Summary
The panel warned that top-down AI programmes chasing something to show leadership cloud judgment, and that engineers need time to explore. Teams are shrinking towards small, cross-functional groups of generalists owning bounded problems, with experiments like an engineer, domain expert and agents working together. Panellists also asked for more juniors, since today's juniors are tomorrow's seniors.

## Key takeaways

1. **Judgment is the common thread, and it can't be switched on.** AJ framed the session around leaders exercising judgment and "flowing judgment through teams".
   - For Dave that meant which models to use and how far up the ladder to climb.
   - For Krishna it meant productivity trade-offs.
   - For Andy it meant how much change a team can sustain and where the bottlenecks will be.

2. **Dave: bottom-up beats top-down.** Enterprise top-down AI programmes are sometimes "I just need something to be able to show… the next rung or two up the ladder that I get AI", and that "really clouds people's judgment."
   - Give engineers time to explore where tools fit and where they don't, because "you can't just have judgment appear out of nowhere."
   - Sycophancy is a hazard too: tell Claude your idea and it will "flatter you going, this is amazing."
   - People need to build "that judgment muscle themselves."

3. **Krishna: judgment is what separates seniors from juniors, and it is built through guarded experimentation.** It comes with time and failures.
   - Organisations should set firm guardrails ("don't give your production API keys to AI") and then give teams space and time to experiment.
   - There is no single answer.
   - Teams should keep "both clocks" running: productivity and learning.

4. **Andy: small, talent-dense teams of generalists.** The best teams are small, with high talent density and mostly T-shaped generalists who hold each other to account. AI helps because specialisms are blending, so you no longer need "one of these kind of person and one of those."

5. **Dealing with complexity means shrinking the problem, not scaling the process.** Asked about cognitive debt and ever-more-complex stacks, Andy cited Conway's Law.
   - Rather than asking how to scale agile to the enterprise, break the problem down so that small teams own bounded areas. Use strangler patterns on monoliths.
   - AI might help, but given the attempts to rewrite the Linux kernel in Rust, "there's gonna be a hell of a lot that's not gonna fit in a context window."
   - Krishna's team rule for small things is "AI-fy that shit": just do it, then bring it to team review. About 80% of the time the team is happy, and the other 20% someone catches a missed consideration.
   - All of this sits inside org-wide rules on data governance, sovereignty and security.
   - Dave joked "have you heard of SAFe?", then backed small teams that own a service with a product mindset, as opposed to "smashing out tickets".

6. **Team design is moving from two-pizza to one-pizza to "two in the box".**
   - At the AWS Summit Sydney exec forum, Dave heard AWS discuss one-pizza teams, and AWS exploring "two in the box": an engineer, a domain expert and agents.
   - Andy's default team size is "five plus or minus two", cross-functional and aligned to a customer outcome. With AI he leans towards the minus.
   - Platform silos (iOS-only, Android-only) make less sense when good engineers are "much more capable across the stack now."
   - His aim is to keep the same headcount, split teams in half, and give each one customer problem instead of two.
   - "And can I also just add, more juniors, please?" AJ: "you don't have seniors tomorrow unless you have juniors today."

7. **Get close to the customer, whatever you call it.** AJ called "forward-deployed engineer" a Silicon Valley rebrand of the consultant or business partner.
   - **Andy** is setting up an "AI value pod" that goes into a business area and solves problems. It draws on Team Topologies, with value-stream teams in the field and a platform team, and a loop that carries learnings both ways. He recalled a ThoughtWorks video of engineers coding in a department store and testing with real shoppers. You can now do several iterations in a day: "the value of vibe coding in that is immense."
   - **Krishna:** small teams do deliver faster, for example in presales ("we don't really need production grade stuff for presales") and client engagements. The bottleneck is people knowing the pipeline. "Once we fix the people… and the process… the tooling just fits in."
   - **Dave:** "forward deployed engineer is just a way for SaaS companies to do professional services in a way that keeps the investors happy." He has still always worked best close to the customer. Large organisations put layers between you and the user, and "two weeks later, the answer comes back, oh, they're not really sure."

8. **Small units clearing old backlogs is where the productivity shows up.** AJ's closing example: a former colleague who took to AI engineering early became a technology business partner. Working with domain experts in a two- or three-person unit, he is "smashing through" backlog items that had sat in the enterprise for about ten years.

## Mentioned in the talk
- Claude (sycophancy example); SAFe (joke); Conway's Law; strangler pattern; Linux-kernel-in-Rust rewrite attempts
- Amazon two-pizza, one-pizza and "two in the box" teams (AWS Summit Sydney exec forum); Team Topologies; ThoughtWorks department-store video
- Forward-deployed engineer (as a role label); vibe coding
