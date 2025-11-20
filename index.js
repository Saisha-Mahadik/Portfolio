<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Saisha Mahadik — DevOps & Cloud Engineer</title>
  <meta name="description" content="Portfolio website for Saisha Mahadik — DevOps & Cloud Engineer specializing in AWS, Jenkins, Docker, Kubernetes, Ansible, and Terraform." />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0b1220;
      --card: #111a2e;
      --muted: #93a3b8;
      --text: #e6eefc;
      --accent: #5aa2ff;
      --accent-2: #7ce2ff;
      --chip: #0f2547;
      --border: #1b2a46;
    }

    *, *::before, *::after { box-sizing: border-box; }
    html, body { height: 100%; }
    body {
      margin: 0;
      font-family: Inter, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji";
      color: var(--text);
      background: radial-gradient(1200px 800px at 10% -10%, #15335f 0%, transparent 40%),
                  radial-gradient(1200px 800px at 110% 10%, #10314e 0%, transparent 35%),
                  var(--bg);
      line-height: 1.6;
    }
    a { color: var(--accent); text-decoration: none; }
    a:hover { text-decoration: underline; }

    .container { max-width: 1100px; margin: 0 auto; padding: 32px 20px 80px; }
    header {
      display: grid; grid-template-columns: 1fr; gap: 16px; align-items: center; margin-bottom: 28px;
    }
    .topbar {
      display: flex; gap: 16px; justify-content: space-between; align-items: center; flex-wrap: wrap;
      background: rgba(255,255,255,0.02); border: 1px solid var(--border); padding: 12px 16px; border-radius: 16px;
      backdrop-filter: blur(6px);
    }
    .brand { display: flex; gap: 14px; align-items: center; }
    .avatar {
      width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, var(--accent), var(--accent-2));
      display: grid; place-items: center; color: #0b1220; font-weight: 800; letter-spacing: 0.5px;
      box-shadow: 0 10px 24px rgba(90,162,255,.2);
    }
    .title h1 { font-size: 1.3rem; margin: 0; }
    .title p { margin: 0; color: var(--muted); font-size: .95rem; }

    .contact { display: flex; gap: 16px; flex-wrap: wrap; }
    .contact a, .contact span {
      display: inline-flex; gap: 8px; align-items: center; padding: 8px 12px; border-radius: 999px; background: var(--chip);
      border: 1px solid var(--border); color: var(--text); font-size: .9rem;
    }

    .hero { margin: 26px 0 10px; }
    .hero h2 { font-size: 2rem; margin: 0 0 10px; }
    .hero p { color: var(--muted); margin: 0; max-width: 900px; }

    .grid { display: grid; grid-template-columns: 1fr; gap: 18px; margin-top: 26px; }
    @media (min-width: 1000px) { .grid { grid-template-columns: 1.1fr 1fr; } }

    .card { background: var(--card); border: 1px solid var(--border); border-radius: 20px; padding: 20px; box-shadow: 0 10px 30px rgba(0,0,0,.25); }
    .card h3 { margin-top: 0; font-size: 1.15rem; letter-spacing: .2px; }

    .skills { display: flex; flex-wrap: wrap; gap: 10px; }
    .chip { background: var(--chip); border: 1px solid var(--border); padding: 8px 12px; border-radius: 999px; font-size: .9rem; }

    ul.clean { list-style: none; padding: 0; margin: 0; }
    ul.clean > li { padding-left: 0; margin-bottom: 12px; }
    .item { display: grid; gap: 6px; }
    .item .where { font-weight: 600; }
    .item .when { color: var(--muted); font-size: .92rem; }

    .projects { display: grid; grid-template-columns: 1fr; gap: 12px; }
    @media (min-width: 700px) { .projects { grid-template-columns: 1fr 1fr; } }
    .project { background: linear-gradient(180deg, rgba(122,165,255,0.08), rgba(124,226,255,0.08)); border: 1px solid var(--border); border-radius: 16px; padding: 16px; }
    .project h4 { margin: 0 0 6px; }
    .project p { margin: 0; color: var(--muted); }

    footer { margin-top: 28px; color: var(--muted); text-align: center; font-size: .9rem; }

    @media print {
      body { background: #fff; color: #000; }
      .card, .project { box-shadow: none; background: #fff; border: 1px solid #ddd; }
      a { color: #000; text-decoration: underline; }
      .topbar { background: #fff; border: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <div class="topbar">
        <div class="brand">
          <div class="avatar">SM</div>
          <div class="title">
            <h1>Saisha Mahadik</h1>
            <p>DevOps & Cloud Engineer • AWS • Jenkins • Linux • CI/CD & Automation</p>
          </div>
        </div>
        <nav class="contact">
          <a href="tel:+919769204427">📞 +91 97692 04427</a>
          <a href="mailto:saishamahadik23@gmail.com">✉️ saishamahadik23@gmail.com</a>
          <a href="https://www.linkedin.com/in/saisha-mahadik-ba3b6a219/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/Saisha-Mahadik" target="_blank" rel="noopener">GitHub</a>
          <span>📍 Mumbai, India 400092</span>
        </nav>
      </div>
    </header>

    <section class="hero">
      <h2>Building scalable, automated, and secure systems.</h2>
      <p>DevOps & Cloud Engineer with 2+ years of experience designing, deploying, and automating applications using AWS, Jenkins, Docker, Kubernetes, Ansible, and Terraform. Passionate about CI/CD, infrastructure as code, and container orchestration to improve reliability.</p>
    </section>

    <section class="grid" aria-label="Main content">
      <!-- Left column -->
      <div class="card">
        <h3>Professional Experience</h3>
        <ul class="clean">
          <li class="item">
            <div class="where">Software Developer — Fincrux Technologies (Finlatics), Mumbai</div>
            <div class="when">Oct 2023 — Present</div>
            <ul>
              <li>Built dynamic web pages and admin panels using JavaScript, React.js, and Redux.</li>
              <li>Migrated React class components to functional components, improving performance and maintainability.</li>
              <li>Developed a cross-platform mobile app using React Native, implementing Material Design and optimizing usability.</li>
            </ul>
          </li>
        </ul>

        <h3 style="margin-top:18px;">Internships</h3>
        <ul class="clean">
          <li class="item">
            <div class="where">Web Developer Intern — Fourty60 Infotech, Mumbai</div>
            <div class="when">Jul 2023 — Sep 2023</div>
            <ul>
              <li>Designed responsive websites using HTML5, CSS3, and Bootstrap for industrial clients.</li>
              <li>Contributed to a piping project with performance-focused web design.</li>
              <li>Ensured cross-browser compatibility and optimized user experience.</li>
            </ul>
          </li>
          <li class="item">
            <div class="where">Intern — Adani Electricity Mumbai Limited, Mumbai</div>
            <div class="when">May 2019 — Jun 2019</div>
            <ul>
              <li>Developed a shopping cart web application using the OutSystems platform.</li>
              <li>Evaluated platform performance and documented functional workflows.</li>
              <li>Assisted in troubleshooting and implementing workflow enhancements.</li>
            </ul>
          </li>
        </ul>
      </div>

      <!-- Right column -->
      <aside class="card">
        <h3>Skills</h3>
        <div class="skills">
          <span class="chip">Linux</span>
          <span class="chip">Shell Scripting</span>
          <span class="chip">Git / GitHub</span>
          <span class="chip">CI/CD (Jenkins)</span>
          <span class="chip">Terraform</span>
          <span class="chip">Ansible</span>
          <span class="chip">Docker</span>
          <span class="chip">Kubernetes</span>
          <span class="chip">Prometheus</span>
          <span class="chip">Grafana</span>
          <span class="chip">Python</span>
          <span class="chip">Maven</span>
          <span class="chip">Tomcat</span>
          <span class="chip">Docker Compose</span>
          <span class="chip">PM2</span>
          <span class="chip">Nginx</span>
          <span class="chip">AWS (EC2, S3, Lambda, EKS, CloudWatch)</span>
          <span class="chip">Azure (VMs, AKS, Azure DevOps, Functions)</span>
          <span class="chip">Jira</span>
          <span class="chip">JavaScript</span>
          <span class="chip">Node.js</span>
          <span class="chip">Bootstrap</span>
          <span class="chip">React.js</span>
          <span class="chip">React Native</span>
          <span class="chip">Redux</span>
          <span class="chip">SQL / MySQL</span>
          <span class="chip">Postman</span>
          <span class="chip">Figma</span>
        </div>

        <h3 style="margin-top:18px;">Education</h3>
        <ul class="clean">
          <li class="item">
            <div class="where">B.E. in Computer Science — New Horizon Institute of Technology & Management, Mumbai</div>
            <div class="when">Jun 2023 • GPA 8.5/10</div>
          </li>
          <li class="item">
            <div class="where">Diploma in Computer Engineering — Vidyalankar Polytechnic, Mumbai</div>
            <div class="when">Jun 2020 • Final Grade 86.23%</div>
          </li>
        </ul>

        <h3 style="margin-top:18px;">Certifications</h3>
        <ul class="clean">
          <li>Project Experience Certificate — PaperLive Learning</li>
          <li>DevOps, AWS, Azure — PaperLive Learning (Course Completion)</li>
          <li>SQL and Relational Databases 101 — Cognitive Class</li>
          <li>Programming for Everybody (Python) — Coursera</li>
        </ul>

        <h3 style="margin-top:18px;">Languages</h3>
        <ul class="clean">
          <li>English</li>
          <li>Hindi</li>
          <li>Marathi</li>
        </ul>
      </aside>
    </section>

    <section class="card" style="margin-top: 18px;">
      <h3>Projects</h3>
      <div class="projects">
        <article class="project">
          <h4><a href="https://github.com/Saisha-Mahadik/3TierArchitecture-Project" target="_blank" rel="noopener">3‑Tier Architecture on AWS</a></h4>
          <p><strong>Tools:</strong> AWS EC2, RDS, S3, IAM, Auto Scaling, Load Balancer</p>
          <p>Deployed a 3‑tier architecture with EC2 Auto Scaling, Application Load Balancer, IAM roles, and Amazon RDS. Automated with AMIs and launch templates; backups to S3 for resilience.</p>
        </article>

        <article class="project">
          <h4><a href="https://github.com/Saisha-Mahadik/DC-BookApp-Project" target="_blank" rel="noopener">BookHaven — Book Store Management Platform</a></h4>
          <p><strong>Tools:</strong> Node.js, MySQL, Docker, Docker Compose, Nginx</p>
          <p>Containerized Node.js + MySQL app with Docker & Docker Compose, enabling persistent storage, networking, and scalable multi‑container deployment.</p>
        </article>

        <article class="project">
          <h4><a href="https://github.com/Saisha-Mahadik/Netflix-Pipeline-Project-master" target="_blank" rel="noopener">Netflix Pipeline Project (CI/CD with Jenkins)</a></h4>
          <p><strong>Tools:</strong> Jenkins, GitHub, Maven, Tomcat, AWS EC2</p>
          <p>Implemented Jenkins Declarative Pipeline with GitHub webhooks, packaged with Maven, and deployed WAR artifacts to Apache Tomcat for faster, reliable releases.</p>
        </article>

        <article class="project">
          <h4><a href="https://github.com/Saisha-Mahadik/BookMyShow-Project" target="_blank" rel="noopener">Book My Show App Deployment — DevSecOps Project</h4>
          <p><strong>Tools:</strong> GitHub, Jenkins, SonarQube, Docker, Kubernetes (EKS), Prometheus, Grafana, OWASP Trivy</p>
          <p>Implemented a complete DevSecOps pipeline for a Book My Show–clone application including Dockerized builds, EKS deployment, monitoring, and container image security scanning.</p>
        </article>
      </div>
    </section>

    <footer>
      <p>© <span id="year"></span> Saisha Mahadik • Built with HTML & CSS</p>
    </footer>
  </div>

  <script>
    document.getElementById('year').textContent = new Date().getFullYear();
  </script>
</body>
</html>

