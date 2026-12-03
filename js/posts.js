/* ==========================================================
   BLOG POSTS
   ----------------------------------------------------------
   To add a new post, copy one of the blocks below, paste it
   at the TOP of the list, and change the details.
   - slug:     short web-friendly name (lowercase, hyphens)
   - date:     YYYY-MM-DD
   - category: "Leadership & Coaching", "People & Culture" or "News"
   - image:    path to an image (e.g. "images/blog/my-post.jpg")
   - excerpt:  one or two sentences shown on the blog list
   - body:     the post itself, written in HTML (<p>, <ul>, <li>, <strong>)
   ========================================================== */

const IMG = "https://img1.wsimg.com/isteam/ip/7b19b0ec-9f22-407c-b054-535e924c3b76/";

const POSTS = [
  {
    slug: "interim-ceo-for-scouts-ni",
    title: "Interim CEO for Scouts NI",
    date: "2026-07-23",
    category: "News",
    image: IMG + "1784718781490.jpg",
    excerpt: "I’m delighted to join Scouts NI as Interim Chief Executive.",
    body: `
      <p>I’m delighted to join Scouts NI as Interim Chief Executive.</p>
    `
  },
  {
    slug: "cipd-ni-hr-awards",
    title: "CIPD NI HR Awards",
    date: "2026-06-15",
    category: "News",
    image: IMG + "cipd-learning-logo.png.png",
    fit: "contain",
    excerpt: "The CIPD NI HR Awards are now open – I’d love to see all NI HR and OD professionals putting their names forward.",
    body: `
      <p>The CIPD NI HR Awards are now open – I’d love to see all NI HR and OD professionals putting their names forward.</p>
      <p>If you’ve made a difference this year, don’t keep it to yourself. Your story could inspire others across our profession.</p>
      <p><a href="https://lnkd.in/e_ik6wcm" target="_blank" rel="noopener">Find out more and enter here</a></p>
    `
  },
  {
    slug: "cipd-branch-in-northern-ireland",
    title: "CIPD Branch in Northern Ireland",
    date: "2026-06-08",
    category: "News",
    image: IMG + "1780677507849.jpg",
    excerpt: "So excited to be joining the CIPD Branch in Northern Ireland! It’s a very exciting time to be part of the people profession.",
    body: `
      <p>So excited to be joining the CIPD Branch in Northern Ireland!</p>
      <p>It’s a very exciting time to be part of the people profession. From AI and changing legislation to wellbeing, skills and leadership challenges, organisations are navigating significant change – and HR has a key role to play in shaping what comes next.</p>
      <p>I’m looking forward to working alongside the branch committee, an amazing team of volunteers, to support and champion our profession across Northern Ireland.</p>
      <p>Thanks to everyone who voted!</p>
    `
  },
  {
    slug: "pips-suicide-prevention-ireland-charity",
    title: "PIPS Suicide Prevention Ireland Charity",
    date: "2026-05-19",
    category: "News",
    image: IMG + "pips_charity_logo.jpg",
    fit: "contain",
    excerpt: "During Mental Health Awareness Week I’m delighted to announce that I’ve joined the board of trustees at PIPS Suicide Prevention Ireland.",
    body: `
      <p>During Mental Health Awareness Week I’m delighted to announce that I’ve joined the board of trustees at PIPS Suicide Prevention Ireland Charity 💚</p>
      <p>Mental health has never mattered more. Behind every smile, every workplace challenge and every “I’m fine” could be someone quietly struggling.</p>
      <p>I’m excited to support such an incredible organisation alongside an amazing team of trustees, staff and volunteers who show up every day with compassion, heart and hope.</p>
      <p>Please check in on people 💚 Sometimes one conversation can make all the difference.</p>
    `
  },
  {
    slug: "exciting-announcement",
    title: "Joining the Board of Contact",
    date: "2026-04-20",
    category: "News",
    image: IMG + "1776681604166.jpg",
    fit: "contain",
    excerpt: "I’ve joined the Board of Trustees at Contact – the national charity for families with disabled children.",
    body: `
      <p>I’ve joined the Board of Trustees at Contact – for families with disabled children!</p>
      <p>Contact is a national charity doing incredible work supporting families with disabled children – offering practical advice, emotional support, and a sense of community when it’s needed most. It’s about making sure families feel heard, supported, and not alone.</p>
      <p>I’m excited to contribute to the amazing impact this charity already makes.</p>
      <p>Looking forward to what’s ahead 💙</p>
    `
  },
  {
    slug: "who-is-your-superhero",
    title: "Who is your Superhero?",
    date: "2026-04-07",
    category: "Leadership & Coaching",
    image: IMG + "1775560588967.jpg",
    excerpt: "Can you imagine my face when I was presented with a life-size cardboard cut-out of me? It perfectly captures something I explore all the time in coaching.",
    body: `
      <p>Can you imagine my face when I was presented with a cardboard cut-out of me (yes, this was the actual size)?! It perfectly captures something I explore all the time in coaching and employee development.</p>
      <p>I was working with someone recently who had lost her confidence and self-belief. I asked one simple question: <strong>“Who’s your superhero, and why?”</strong></p>
      <p>“Batwoman,” she said. Fearless, confident, resilient, stands her ground.</p>
      <p>Then I asked: <strong>“Where are you already doing that?”</strong></p>
      <p>That’s when it landed. Because the qualities we admire in others are often the ones we can’t yet see in ourselves.</p>
      <p>And I understand that, because I’ve been there too. There was a time I couldn’t see what others saw in me. As a single mother of three, juggling a lot of balls, I thought that I wasn’t managing. I doubted myself. I played small. Until I did the work to reconnect with my own confidence and self-belief.</p>
      <p>And now, that’s the work I love doing – helping people see what they can’t yet see in themselves and, most importantly, step into it with confidence 💫</p>
      <p>Who’s your superhero, and what does that say about you? And just for fun, can you guess who mine is? 😉</p>
    `
  },
  {
    slug: "even-coaches-need-coaching",
    title: "Even coaches need coaching",
    date: "2026-03-16",
    category: "Leadership & Coaching",
    image: IMG + "1773659218913.jpg",
    excerpt: "Over the past few months I invested in coaching for myself, and it was transformational.",
    body: `
      <p>Over the past few months I invested in coaching for myself, and it was transformational.</p>
      <p>I had found myself feeling a little stuck. Part of me absolutely loves working for myself:</p>
      <ul>
        <li>💜 The freedom</li>
        <li>💜 The autonomy</li>
        <li>💜 The ability to build Debbie Morrow People Solutions in a way that aligns with my values</li>
      </ul>
      <p>But another part of me was still holding onto the idea that security might lie in working within an organisation again. So I had one foot in each camp – not quite moving forward in either direction.</p>
      <p>Working with Jill O’Reilly gave me something that is priceless: space to think honestly.</p>
      <ul>
        <li>🧠 Space to put all my thoughts on the table</li>
        <li>💭 Space to challenge my own assumptions</li>
        <li>✨ Space to recognise what I really wanted</li>
      </ul>
      <p>Over six coaching sessions I realised that I love working for myself far more than I had allowed myself to admit – the variety, the relationships with clients, the ability to do purposeful work, and the freedom to create.</p>
      <p>Coaching didn’t give me the answers. It helped me find my own clarity. After six sessions I stepped forward again, confident in my direction.</p>
      <p>And it reminded me exactly why coaching is so powerful. Because sometimes the most valuable thing we can give ourselves is time, space and the right questions.</p>
      <p>💬 I’m curious: when was the last time you gave yourself space to really think about what you want next?</p>
    `
  },
  {
    slug: "leaders-managers-conversations",
    title: "Leaders & Managers conversations",
    date: "2026-03-16",
    category: "People & Culture",
    image: "images/debbie-desk.jpg",
    excerpt: "A pattern I’m noticing: many SME owners and managers are carrying a huge amount when it comes to people and culture.",
    body: `
      <p>A pattern I’m noticing when speaking with leaders…</p>
      <p>Many SME owners and managers are carrying a huge amount when it comes to people and culture. Not because they don’t care about their teams – quite the opposite. But because they are juggling:</p>
      <ul>
        <li>difficult conversations they’re unsure how to approach</li>
        <li>teams that have grown quickly without clear structures</li>
        <li>recruitment and retention challenges</li>
        <li>trying to run the business while also managing people issues</li>
      </ul>
      <p>If any of this sounds familiar, you’re certainly not the only leader navigating it right now. And often there isn’t really a space to step back and talk things through with someone outside the organisation.</p>
      <p>So I thought I would try something. I’m opening up <strong>5 complimentary Organisational People &amp; Culture Reviews</strong> – a relaxed 45-minute conversation where we can:</p>
      <ul>
        <li>explore the people challenges you’re currently facing</li>
        <li>look at what’s working well in your organisation</li>
        <li>identify a few practical steps that might make things easier for you and your team</li>
      </ul>
      <p>I’m pretty confident that you will gain some insights that you can take away.</p>
      <p>If you’re a business owner, leader or manager and this would be helpful, <a href="contact.html">get in touch</a> and I’ll arrange a time.</p>
      <p>And I’m curious… what’s the biggest people challenge you’re seeing in organisations right now?</p>
    `
  },
  {
    slug: "who-has-helped-you-rise",
    title: "Who has helped you rise?",
    date: "2026-02-25",
    category: "Leadership & Coaching",
    image: IMG + "1772041276568.jpg",
    excerpt: "Who has helped you rise – in life, in your career, and during those moments of self-doubt and imposter syndrome?",
    body: `
      <p><strong>Who has helped you rise – in life, in your career, and during those moments of self-doubt and imposter syndrome?</strong></p>
      <p>I’ve been reflecting on this as we approach International Women’s Day 2026 and this year’s theme, <strong>Give to Gain</strong>.</p>
      <p>Yes, incredible women have shaped me. But so have powerful male allies: my dad, my partner, my two sons, and the many male mentors, coaches, colleagues and friends who championed me along the way.</p>
      <p>I remember one CEO early in my career saying to me, “You’re more capable than you realise.” At the time I wasn’t sure I believed him. But he trusted me with stretch opportunities before I was ready. Those opportunities gave me the space to step up, demonstrate my impact and prove to myself what he already saw.</p>
      <p>These are the men who believed in me, challenged me, advocated for me, and reminded me of my strength when my self-belief wobbled.</p>
      <p><strong>So in the spirit of Give to Gain, I’m offering:</strong></p>
      <ul>
        <li>✨ Two complimentary 60-minute coaching sessions to help you build clarity, confidence and positive impact</li>
        <li>💜 One for a woman</li>
        <li>💜 One for a male ally</li>
        <li>💜 Transgender and non-binary individuals are warmly included</li>
      </ul>
      <p>If this feels right for you, <a href="contact.html">send me a message</a>. Let’s use this IWD to lift each other higher.</p>
      <p>I’d love you to share – who helped you rise? 💜</p>
    `
  },
  {
    slug: "dmps-culture-model",
    title: "The DMPS Culture Model™",
    date: "2026-02-20",
    category: "People & Culture",
    image: IMG + "1771520488958.jpg",
    excerpt: "One of the most valuable frameworks I use today, the DMPS Culture Model™, was shaped through real experience.",
    body: `
      <p>One of the most valuable frameworks I use today, the <strong>DMPS Culture Model™</strong>, was shaped through real experience.</p>
      <p>I was brought into an organisation experiencing rapid growth. On the surface, the story the owners were telling themselves was a successful one. The business was expanding, opportunities were increasing and the future felt exciting.</p>
      <p>Behind the scenes, the reality was different:</p>
      <ul>
        <li>Leaders had been promoted without the support needed to lead effectively</li>
        <li>Roles and expectations were unclear</li>
        <li>Decision-making remained with the founders, creating bottlenecks at the top</li>
        <li>Teams were working harder than ever but lacked confidence and direction</li>
      </ul>
      <p>Using what is now the DMPS Culture Model™, I worked with the organisation to focus on five key areas:</p>
      <ul>
        <li>✔ Strengthening leadership capability</li>
        <li>✔ Creating clarity around roles and expectations</li>
        <li>✔ Putting strong people foundations in place</li>
        <li>✔ Supporting the organisation through growth and change</li>
        <li>✔ Rebuilding engagement, trust and confidence</li>
      </ul>
      <p>The impact was transformational:</p>
      <ul>
        <li>💡 Leaders became more confident and empowered</li>
        <li>⚡ Decision-making became faster and more effective</li>
        <li>🤝 Teams felt clearer, more supported and engaged</li>
        <li>📊 Pressure reduced and performance improved</li>
        <li>🌱 The organisation moved from firefighting to leading</li>
      </ul>
      <p>This experience became the foundation of the DMPS Culture Model™, a practical framework that helps organisations intentionally build strong, healthy workplace cultures.</p>
      <p>Every organisation reaches a point where growth puts pressure on leadership and culture. Having the right framework in place makes all the difference.</p>
      <p>If this resonates with your organisation’s journey, I’d love to <a href="contact.html">have a conversation</a>.</p>
    `
  }
];
