# Software Engineer II - Customer Networking: Appian

- **Title:** Software Engineer II - Customer Networking
- **Employer:** Appian
- **URL:** https://job-boards.greenhouse.io/appian/jobs/8473884
- **Apply:** same page (Greenhouse form)
- **Location:** McLean, Virginia (office; the form asks about in-person attendance)
- **Pay:** Base $100,000 - $200,000 USD, plus a discretionary bonus; some roles get equity
- **Job ID:** Greenhouse 8473884
- **Posted:** December 10, 2026 (first_published); updated December 22, 2026; open on 2026-12-22
- **Fetched:** 2026-12-22 from the Greenhouse public API (boards-api.greenhouse.io, board appian)

---

Here at Appian, our values of Intensity and Excellence define who we are. We set high standards and live up to them, ensuring that everything we do is done with care and quality. We approach every challenge with ambition and commitment, holding ourselves and each other accountable to achieve the best results. When you join Appian, you’ll be part of a passionate team dedicated to accomplishing hard things, together.

ABOUT THE TEAM

The Customer Networking team builds the private connections between customer networks and Appian Cloud. Customers link their corporate networks, or networks in other cloud providers, to their hosted Appian environments over IPsec VPN. This lets Appian integrate with the systems inside those networks, such as databases and other internal services, and lets the customer's users reach Appian privately. The service runs at scale and is automated end to end, in more than 20 AWS regions including GovCloud.

THE OPPORTUNITY

The Customer Networking team builds the private connections between customer networks and Appian Cloud. Customers link networks in their offices or in other cloud providers to their hosted Appian environments in Appian Cloud over IPsec VPN. This lets Appian integrate with the systems inside those networks, such as databases and other internal services, and lets the customer's users reach Appian privately. The service runs at scale and is automated end to end, in more than 20 AWS regions including GovCloud. Today it is imperative and built on Pulumi and Terraform. We are rebuilding it on the Stratus Platform, Appian's internal platform for running services and infrastructure on AWS. The platform is declarative and built on Crossplane and Kubernetes. You will help build and run the new system, working with senior engineers on the team. You will also help move live customers onto it without requiring any change on their side, and without their noticing. The engineering challenges include: * Seamless Integration: Make the VPN invisible to applications. An application sends traffic to a customer's system like any other destination, and the platform carries it through an encrypted tunnel without the application knowing. * Network Disambiguation: Send traffic to the right network when addresses overlap. Some customers use the same private addresses that Appian uses internally, so one address can mean two different places. You help make sure traffic always reaches the right one. * Fleet Management: Manage pods without dropping connections. VPN connections live in the memory of a pod, but the platform restarts and reschedules pods for upgrades and node changes. You help work out how to hand a connection over with as little disruption as possible. * Public Egress: Keep our public IP addresses fixed. Customers allow our addresses in their own firewalls and can change them only through their own change process, which can take weeks. Those addresses must survive every change we make to our infrastructure. * Multi-Tenant Isolation: Keep customers isolated on shared gateways. Several customers share a gateway, but their traffic and routes must never mix, and one customer's problem must not affect another's. * Troubleshooting and Maintenance: Debug a connection when you can see only half of it. The customer runs the other end, on routers from many vendors, set up by their own team. You diagnose from our side with logs, metrics and packet captures. * Migration: Move every live customer to the new system with no change on their side. You do not need prior experience with VPN, DNS or BGP - we will teach you those. We are looking for engineers who are comfortable with Kubernetes and want to learn how networking works on Linux. VPN traffic crosses the Linux networking stack, inside pods and on the nodes they run on, and you will understand and control it at the lowest level: iptables or nftables, routing tables, network namespaces and kernel behaviour. You do not need to know these today, but you do need to want to learn them, well enough to read a packet capture and say what went wrong.

WHAT YOU'LL DO

- Deliver well-scoped parts of VPN from a short design through to production

- Build Crossplane compositions and the supporting services for VPN gateways, tenants and VPN pods, to designs agreed with the team

- Build the system that lets each VPN pod configure itself (IPsec, BGP, DNS, forwarding)

- Build and test the automated migration path for live customer environments, including the cutover for shared gateways

- Maintain existing and new VPN infrastructure in production for enterprise customers, take part in on-call rotations and troubleshoot incidents

- Contribute to the observability stack: metrics, logs, alerts and SLOs

- Take part in design reviews, write design documents for the pieces you own, and give and receive feedback so that the team stays aligned on technical direction

- Work with the Stratus Platform team on the shared services VPN depends on, such as configuration management and capacity scaling

REQUIRED QUALIFICATIONS

- Experience building backend or infrastructure systems that run in production

- A basic understanding of Kubernetes and containers

- Some familiarity with networking basics, such as TCP/IP

- Comfortable working in Go or Python

- Experience developing software with AI tools, or a willingness to use them

- Experience, or a strong interest, in changing a live system that customers depend on, with staged rollouts and a way back

- Clear written communication. You will write design notes and the runbooks

PREFERRED QUALIFICATIONS

- IPsec or IKE in production (Libreswan, strongSwan or similar), or BGP (FRR, Quagga, Bird)

- Kubernetes controllers, operators or admission webhooks

- AWS networking, such as security groups, ENIs, Elastic IPs and IAM

- Infrastructure as code, such as Terraform or Crossplane

- Working knowledge of Linux

- Observability stacks such as Prometheus and Grafana

- Maintaining enterprise-grade production systems

- Experience migrating a live system from one design to another

The base salary range represents a good faith and reasonable estimate of the range at the time of posting. Actual compensation will be dependent on a number of factors including, but not limited to, the candidate’s relevant work experience, qualifications, internal peer equity, and market and business conditions that exist when extending an offer. A discretionary bonus may be awarded in recognition of individual and company performance.

In addition, Appian provides generous benefits offerings that include a 401(k) plan with company match, flexible time off, paid parental leave, medical, dental, and vision plans, life insurance, disability insurance, wellness programs, flexible spending accounts, health savings account contributions, an employee referral bonus program, and learning and development resources. Certain positions may be eligible for equity awards. 

Pay and benefits are subject to change at any time, consistent with the terms of any applicable compensation, commission, bonus, or benefit plans.

Base Salary Range
$100,000 - $200,000 USD

Tools and Resources 

- Training and Development: During onboarding, we focus on equipping new hires with the skills and knowledge for success through department-specific training. Continuous learning is a central focus at Appian, with dedicated mentorship and the First-Friend program being widely utilized resources for new hires. 

- Growth Opportunities: Appian provides a diverse array of growth and development opportunities, including our leadership program tailored for new and aspiring managers, a comprehensive library of specialized department training through Appian University, skills based training, and tuition reimbursement for those aiming to advance their education. This commitment ensures that employees have access to a holistic range of development opportunities.

- Community: We’ll immerse you into our community rooted in respect starting on day one. Appian fosters inclusivity through our 8 employee-led affinity groups. These groups help employees build stronger internal and external networks by planning social, educational, and outreach activities to connect with Appianites and larger initiatives throughout the company.

Benefits

Appian offers a comprehensive benefits package designed to support your health, wellbeing, and financial future. Benefits may include health coverage, Employee Assistance Program (EAP) with free mental health support, life and disability insurance, an Employee Stock Purchase Program (ESPP), a retirement/pension plan, wellness dollars, tuition reimbursement, family-forming benefits and more. Benefits vary by country - please ask your Talent Acquisition contact for details specific to the location you are applying to.

About Appian

Appian provides AI automation for the most important business processes at the world’s largest organizations. Our platform is known for its unique power, reliability, and scale. We’ve been automating processes for more than 25 years and have proven expertise in enterprise operations. For more information, visit appian.com. 

Follow Appian: LinkedIn, YouTube, Instagram, Facebook, and X. 

Appian is an equal opportunity employer that strives to attract and retain the best talent. All qualified applicants will receive consideration for employment without regard to any physical or mental disability, protected veteran status, or any other characteristic protected by applicable law. 

Appian provides reasonable accommodations to applicants in accordance with all applicable laws. If you need a reasonable accommodation for any part of the employment process, please contact us by email at ReasonableAccommodations@appian.com. Please note that only inquiries concerning a request for reasonable accommodation will be responded to from this email address.

Appian's Applicant & Candidate Privacy Notice
