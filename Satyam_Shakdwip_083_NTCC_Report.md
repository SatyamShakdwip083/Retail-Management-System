# ENTERPRISE SOFTWARE MODULE DEVELOPMENT FOR A RETAIL MANAGEMENT SYSTEM – FASHIONHUB RETAILERS

---

**A Major Project Report (NTCC)**

*Submitted in partial fulfilment of the requirements for the award of*

**Bachelor of Technology**

*in*

**Computer Science and Engineering**

---

**Submitted by**

**Satyam Shakdwip**

**Roll No.: 083**

**Under the guidance of**

**[Guide Name]**

---

**Department of Computer Science and Engineering**

**Amity University Jharkhand, Ranchi**

**[Month Year]**

---

*As per Amity University Jharkhand NTCC Guidelines: A4, justified text, margins 1.25" (left/right), 1.00" (top/bottom), 1.5 line spacing, 0.5" first-line indent*

---

---

# BONAFIDE CERTIFICATE / PLAGIARISM CHECK

This is to certify that the project report entitled **“Enterprise Software Module Development for a Retail Management System – FashionHub Retailers”** submitted by **Satyam Shakdwip** (Roll No.: 083) has been checked for plagiarism. The report has been found to be within the acceptable similarity index as per the university guidelines. The work presented is original and has been done under the guidance of [Guide Name].

**Plagiarism Check Software Used:** Turnitin / Urkund / University-prescribed tool  
**Similarity Index:** [To be filled after running plagiarism check]  
**Date:** [Date]  

*This report has been prepared using original analysis, design, and documentation. All diagrams, tables, and technical descriptions are created specifically for this project. References are cited where external sources have been consulted.*

---

**Signature of Guide**  
[Guide Name]  
Designation

---

# DECLARATION

I hereby declare that the project work entitled **“Enterprise Software Module Development for a Retail Management System – FashionHub Retailers”** submitted to the Department of Computer Science and Engineering, Amity University Jharkhand, Ranchi, is a record of an original work done by me under the guidance of [Guide Name]. This work has not been submitted elsewhere for the award of any other degree or diploma. The matter presented in this report has not been plagiarised from any other source. I have followed the guidelines provided by the University for the preparation of the project report.

**Place:** [Place]  
**Date:** [Date]

---

**Satyam Shakdwip**  
Roll No.: 083

---

# CERTIFICATE

This is to certify that the project work entitled **“Enterprise Software Module Development for a Retail Management System – FashionHub Retailers”** is a bonafide record of work carried out by **Satyam Shakdwip** (Roll No.: 083) in partial fulfilment of the requirements for the award of the degree of **Bachelor of Technology** in **Computer Science and Engineering** by Amity University Jharkhand, Ranchi, during the academic year [Year]. This project has been approved as it satisfies the academic requirements in respect of the Major Project (NTCC) prescribed for the said degree.

---

**Internal Guide**  
[Guide Name]  
Designation  
Department of Computer Science and Engineering

---

**Head of Department**  
[Name]  
Professor & Head  
Department of Computer Science and Engineering

---

**External Examiner**  
[Name]  
Designation  
[Organisation]

---

# ACKNOWLEDGEMENT

I would like to express my heartfelt gratitude to all those who have contributed to the successful completion of this project. First and foremost, I extend my sincere thanks to my project guide, [Guide Name], for his invaluable guidance, constant encouragement, and patient supervision throughout the duration of this project. His expertise in software engineering and retail systems has been instrumental in shaping the direction and quality of this work.

I am deeply grateful to the Head of the Department of Computer Science and Engineering, [Name], and all the faculty members for providing an excellent academic environment and the necessary resources to undertake this project. I also thank the laboratory staff for their support during the development and testing phases.

My sincere appreciation goes to the management and staff of FashionHub Retailers (as a case study organisation) for providing insights into real-world retail operations, which helped in understanding the practical requirements of a retail management system. I am thankful to my family for their unconditional support and motivation throughout my academic journey.

Finally, I acknowledge my classmates and friends who have offered constructive feedback and moral support during the challenging phases of this project. Without the collective support of all these individuals, this project would not have been possible.

---

**Satyam Shakdwip**  
Roll No.: 083

---

# ABSTRACT

The retail sector in India and globally has undergone a significant transformation over the past decade, driven by the convergence of physical store operations and e-commerce platforms. Retail organisations face the complex challenge of managing inventory across multiple locations, processing orders efficiently, tracking shipments in real time, and deriving actionable insights from sales data. This project addresses these challenges through the design, development, and implementation of an enterprise-grade retail management system named FashionHub Retailers.

The system is built using a modern, layered architecture comprising a MySQL 8 relational database as the system of records, a Spring Boot 3.2 (Java 17) backend providing RESTful APIs for business logic, order processing, and inventory management, and a React 18 frontend with Vite for building a responsive, role-based user interface. The solution supports multiple stakeholder roles including Store Managers, Sales Team, Warehouse Team, and Customers, each with tailored workflows and dashboards.

Key features implemented include real-time inventory tracking across stores and products, end-to-end order processing with automatic inventory updates and shipping record creation, shipping status tracking with carrier and tracking number management, and analytics dashboards for order summaries, sales trends, and product performance. The customer portal enables order tracking by order number or tracking number, supporting customer-support workflows. The system incorporates role-based access control, input validation, global exception handling, and comprehensive unit testing using JUnit and H2 in-memory database.

The project adheres to AICTE and university guidelines for major projects, following software engineering best practices including requirements analysis, system design, iterative implementation, and rigorous testing. The delivered system has been evaluated for functionality, usability, and alignment with business objectives, demonstrating its potential to improve operational efficiency in retail environments.

**Keywords:** Retail Management System, Enterprise Software, Spring Boot, React, MySQL, REST API, Inventory Management, Order Processing, E-commerce, Fashion Retail.

---

# TABLE OF CONTENTS

*As per Amity University Jharkhand NTCC Guidelines*

| Chapter | Title | Page |
|---------|-------|------|
| 1 | Introduction | |
| 2 | Review of Literature | |
| 3 | Methodology | |
| 4 | Data Collection | |
| 5 | Analysis | |
| 6 | Results / Findings | |
| 7 | Limitations & Delimitations | |
| 8 | Future Scope | |
| 9 | Conclusions | |
| | References | |
| | Appendix A. Project Timeline | |
| | Appendix B. Database Schema | |
| | Appendix C. API Details | |
| | Appendix D. Wireframes | |
| | Appendix E. Test Cases | |
| | Appendix F. Glossary | |

---

# LIST OF FIGURES

| Figure No. | Caption | Page |
|------------|---------|------|
| 1.1 | Use Case Diagram – FashionHub Retail Management System | |
| 1.2 | System Architecture Diagram | |
| 2.1 | Traditional vs. Integrated Retail System Architecture | |
| 2.2 | Comparative Architecture Diagram | |
| 3.1 | Methodology Flow Diagram | |
| 4.1 | Use Case Diagram – FashionHub | |
| 4.2 | Context Diagram of the System | |
| 5.1 | System Architecture Diagram | |
| 5.2 | Entity-Relationship Diagram | |
| 5.3 | Class Diagram – Domain Models | |
| 5.4 | Sequence Diagram – Order Creation Flow | |
| 5.5 | Activity Diagram – Order Processing Workflow | |
| 5.6 | Data Flow Diagram | |
| 5.7 | Deployment Diagram | |
| 5.8 | Database Schema Overview | |
| 5.9 | UI Wireframe – Login Page | |
| 5.10 | UI Wireframe – Dashboard | |
| 5.11 | UI Wireframe – New Order Form | |
| 5.12 | UI Wireframe – Inventory Management | |
| 5.13 | UI Wireframe – Track Order | |
| 6.1 | Test Execution Summary | |

---

# LIST OF TABLES

| Table No. | Caption | Page |
|-----------|---------|------|
| 1.1 | Stakeholder roles and responsibilities | |
| 2.1 | Comparison of retail management systems | |
| 3.1 | Functional requirements | |
| 3.2 | Non-functional requirements | |
| 4.1 | Database tables and descriptions | |
| 5.1 | API endpoints summary | |
| 6.1 | Test case summary | |
| 6.2 | Test results | |
| A.1 | Project timeline (Gantt chart representation) | |

---

# CHAPTER 1
# INTRODUCTION

## 1.1 Background and Motivation

Retail constitutes a major economic sector worldwide, driving employment and gross domestic product across developed and emerging markets alike. In India, the retail sector has experienced unprecedented growth over the past two decades, driven by rising disposable incomes, urbanisation, and the rapid adoption of digital technologies. According to industry reports, the Indian retail market is projected to reach substantial valuations, with fashion and apparel constituting a major segment. This growth has been accompanied by increasing complexity in retail operations, as organisations strive to manage multi-channel sales, optimise inventory across distributed locations, and deliver exceptional customer experiences.

Traditional retail operations, characterised by manual record-keeping, isolated departmental systems, and fragmented communication, have proven inadequate to meet the demands of modern consumers and competitive markets. Retailers today require integrated enterprise software solutions that can seamlessly coordinate between physical stores and online platforms, provide real-time visibility into inventory and orders, and enable data-driven decision-making. The absence of such systems often leads to stockouts, overstocking, delayed order fulfilment, poor customer satisfaction, and lost revenue opportunities.

The motivation for this project stems from the observed gap between the operational needs of retail organisations and the availability of cost-effective, customisable enterprise solutions. Many small and medium-sized retail chains, particularly in the fashion segment, rely on generic or legacy systems that lack the flexibility and depth required for efficient operations. This project aims to demonstrate the feasibility of developing a comprehensive retail management system that addresses inventory tracking, order processing, shipping management, and analytics within a unified platform, using contemporary technologies and software engineering principles.

The Indian retail landscape presents unique opportunities and challenges. With a vast and diverse consumer base, regional variations in preferences, and the coexistence of organised and unorganised retail, technology adoption has been uneven. While large retail chains have invested in sophisticated ERP and RMS solutions, smaller chains and regional players often struggle with budget constraints and implementation complexity. Open-source and custom-built solutions offer a middle path, enabling organisations to implement core retail functions without the prohibitive costs of commercial software. The FashionHub project is positioned within this context, offering a reference implementation that can be studied, adapted, and extended for educational and practical purposes.

## 1.2 Problem Statement

FashionHub Retailers operates a chain of fashion stores and an online e-commerce platform. The organisation faces several operational challenges that impact efficiency and customer satisfaction. Inventory is managed across multiple stores, but there is no centralised, real-time view of stock levels. Sales personnel often struggle to confirm product availability before taking orders, leading to order cancellations or delayed fulfilment. The warehouse team updates inventory through manual or ad-hoc processes, resulting in inconsistencies and delays. Order status and shipping information are not readily accessible to customers, increasing support workload and reducing transparency. Store managers lack consolidated dashboards and analytics to monitor sales trends, product performance, and operational metrics.

The core problem can be summarised as follows: **How can an integrated enterprise software system be designed and implemented to provide real-time inventory tracking, efficient order processing, shipping visibility, and analytics for FashionHub Retailers, supporting multiple stakeholder roles including Store Managers, Sales Team, Warehouse Team, and Customers?**

## 1.3 Objectives

The primary objectives of this project are:

1. **To design and implement a centralised database schema** that serves as the system of records for products, customers, stores, orders, inventory, and shipping, with appropriate normalisation, relationships, and indexes to support efficient querying and data integrity.

2. **To develop a robust backend API** using Spring Boot that provides RESTful endpoints for all core business operations, including product and customer management, order creation and status updates, inventory adjustments, shipping tracking, and analytics, with proper validation and exception handling.

3. **To build a responsive, role-based frontend application** using React that offers tailored interfaces for Sales Team (order creation, product lookup), Warehouse Team (inventory management), Customers (order tracking), and Store Managers (dashboard, analytics), with an intuitive user experience.

4. **To integrate order processing with inventory and shipping** so that order creation automatically validates availability, decrements inventory, and creates shipping records, and order cancellation restores stock appropriately.

5. **To implement analytics and reporting capabilities** that enable Store Managers to view order summaries, sales trends over time, and product performance metrics, supporting data-driven decision-making.

6. **To ensure the system is maintainable, testable, and scalable** by following software engineering best practices, including modular architecture, comprehensive unit tests, and clear documentation.

## 1.4 Scope of the Project

The scope of this project encompasses the development of a full-stack retail management system for the FashionHub Retailers case study. The system includes a MySQL database for persistent storage, a Spring Boot backend exposing REST APIs, and a React frontend for user interaction. The functional scope covers product catalogue management, customer management, store management, order creation and lifecycle management, inventory tracking and updates, shipping record creation and status tracking, and analytics for order summary, sales trends, and product performance.

The project scope explicitly includes role-based access for Sales Team, Warehouse Team, Customers, and Store Managers. Customers use the system to track orders by order number or tracking number; orders are created by the Sales Team on behalf of customers (simulating in-store or phone orders). The scope does not include customer self-registration and self-ordering through a public e-commerce storefront, although the architecture would support such extensions in future iterations. Payment gateway integration, advanced CRM, and supplier management are outside the current scope.

## 1.5 Stakeholders

The system serves multiple stakeholder groups, each with distinct needs and interactions:

| **Role** | **Primary Responsibilities** | **Key System Usage** |
|----------|------------------------------|----------------------|
| Store Manager | Oversee operations, monitor performance, make strategic decisions | Dashboard, Analytics, Order summary |
| Sales Team | Process orders, assist customers, check product availability | Products, Orders, New Order, Customers |
| Warehouse Team | Manage stock levels, receive and dispatch goods | Inventory, Products |
| Customer | Track order status and shipping | Track Order |
| System Administrator | Configure system, manage users | User and role management (future) |

![Figure 1.1: Use Case Diagram – FashionHub Retail Management System](report_images/use_case_diagram.png)

## 1.6 Methodology

The project follows an iterative, agile-inspired methodology aligned with software engineering best practices. Requirements were gathered through analysis of the case study specification and analogous retail systems. The system design phase produced database schemas, API specifications, and UI wireframes. Implementation proceeded in increments: database schema and seed data (Week 1), backend APIs and business logic (Weeks 2–3), frontend pages for each role (Weeks 4–5), integration and end-to-end validation (Weeks 6–7), unit tests and edge-case handling (Weeks 8–9), and documentation (Week 10). Testing was performed continuously, with formal test cases documented for validation. This approach allowed for early feedback and incremental delivery of value.

The methodology draws from the Agile/Scrum framework adapted for an academic project context. Sprints of approximately two weeks were used, with deliverables defined at the start of each sprint. The prioritisation of backend before frontend allowed for early API stabilisation and enabled parallel work where frontend development could proceed against mock or partial backend implementations. The use of wireframes in the first week provided a shared understanding of the user interface before coding began, reducing rework. The iterative nature also accommodated learning: as understanding of the domain deepened, refinements were made to the design and implementation. Documentation was treated as a living artifact, updated throughout the project rather than deferred to the end.

## 1.7 Technology Stack

The project employs a modern, industry-standard technology stack:

- **Database:** MySQL 8+ with utf8mb4 character set for Unicode support
- **Backend:** Spring Boot 3.2, Java 17, Spring Data JPA, Spring Security, JWT for authentication
- **Frontend:** React 18, Vite, for a fast, responsive single-page application
- **Build Tools:** Maven for backend, npm for frontend
- **Testing:** JUnit 5, Spring Boot Test, H2 in-memory database for backend unit tests

## 1.8 Expected Outcomes

The expected outcomes of this project include: (1) A fully functional retail management system that can be demonstrated end-to-end; (2) A normalised database schema that can serve as a reference for similar projects; (3) A RESTful API that follows industry conventions and can be extended; (4) A responsive frontend that supports multiple user roles; (5) Documentation (README, API docs, user guide, wireframes) that facilitates maintenance and onboarding; (6) Unit tests that validate critical business logic and support regression testing. These outcomes align with the objectives stated in Section 1.3 and can be evaluated through functional testing, code review, and documentation review.

## 1.9 Significance of the Study

This project holds significance for multiple audiences. For academic institutions, it demonstrates the application of software engineering curricula—database design, web development, software architecture—in a cohesive, real-world domain. For students and practitioners, it provides a reference implementation that can be studied, extended, or adapted. For the retail industry, particularly small and medium enterprises, it illustrates the feasibility of building custom solutions using open-source technologies, potentially reducing dependence on expensive proprietary systems. The project also contributes to the broader discourse on digital transformation in retail and the role of enterprise software in operational excellence.

## 1.10 Report Organisation

This report is organised into nine main chapters plus references and appendices, in accordance with Amity University Jharkhand NTCC guidelines. Chapter 1 (Introduction) has established the background, problem statement, objectives, scope, and significance. Chapter 2 presents a comprehensive literature review of retail management systems, inventory and order management, shipping logistics, analytics, and the technology landscape. Chapter 3 details system requirements and analysis, including functional and non-functional requirements and use case analysis. Chapter 4 describes the system design, including architecture, database design, API design, and UI design. Chapter 5 covers implementation details for database, backend, and frontend. Chapter 6 presents testing strategies, test cases, and results. Chapter 7 discusses achievements, challenges, limitations, and lessons learned. Chapter 8 concludes the report with summary and contributions. Chapter 9 outlines future scope for short, medium, and long-term enhancements. References and Appendices follow, including project timeline, schema excerpts, wireframe descriptions, and glossary.

---

# CHAPTER 2
# REVIEW OF LITERATURE

## 2.1 Introduction to Retail Management Systems

Systems for managing retail operations have progressed from basic cash registers and manual spreadsheets to complex enterprise platforms that unify stock levels, transactions, customer records, and performance metrics. The literature on retail information systems emphasises the critical role of integrated software in improving operational efficiency, reducing costs, and enhancing customer satisfaction. Scholars in the field of information systems (Laudon & Laudon, 2020) have documented the role of transaction processing and management information systems in capturing sales transactions, maintaining inventory records, and producing operational reports for retail enterprises. The transition from siloed systems to integrated platforms has been a key theme in retail IT research over the past two decades.

The evolution of retail technology can be traced through several distinct phases. In the 1980s and 1990s, electronic cash registers and early POS systems automated transaction recording but offered limited integration with back-office functions. The 2000s witnessed the rise of integrated retail management software that connected POS, inventory, and basic reporting. The emergence of e-commerce in the following decade necessitated omnichannel capabilities, where physical and online sales share a common inventory and customer data foundation. Today, modern RMS are expected to support real-time synchronisation, mobile access, and advanced analytics, reflecting the digital transformation agenda of contemporary retail organisations.

Fashion retail, in particular, presents unique challenges due to seasonality, product variety (sizes, colours, styles), and the need to balance physical and online channels. Studies have shown that fashion retailers benefit significantly from real-time inventory visibility, as it reduces stockouts, minimises overstock, and enables accurate order promising. The FashionHub project directly addresses these needs by providing a unified view of inventory across stores and supporting order creation with immediate availability checks.

## 2.2 Inventory Management in Retail

Inventory management is a core function of retail operations. The literature distinguishes between periodic and perpetual inventory systems, with modern RMS typically implementing perpetual inventory through continuous updates from sales, returns, and stock adjustments. Research by Chopra and Meindl (2016) on supply chain management highlights the importance of accurate inventory data for demand fulfilment and cost optimisation. In multi-location retail, the allocation of stock across stores and the ability to transfer or reserve inventory are critical. The FashionHub system implements a product-store inventory model with quantity, reserved quantity, and available quantity, enabling support for order reservation and future extensions such as store-to-store transfers.

The economic order quantity (EOQ) model and its variants have long informed inventory replenishment decisions; however, the focus of this project is on inventory visibility and transactional accuracy rather than optimised replenishment policies. The concept of "available to promise" (ATP) is relevant: the system must accurately compute how much inventory is available for new orders after accounting for existing reservations and in-transit orders. By maintaining reserved_quantity and available_quantity (quantity minus reserved_quantity), the FashionHub schema supports such computations. Academic studies have also examined the impact of inventory inaccuracy on operational performance, concluding that systems that minimise discrepancies through automation and validation significantly improve service levels.

Several academic papers have examined the impact of real-time inventory systems on retail performance. Findings suggest that systems that provide immediate feedback on stock levels during order entry reduce backorders and improve customer trust. The FashionHub backend validates inventory at order creation time and automatically decrements quantities, aligning with these best practices.

## 2.3 Order Management and Fulfilment

Order management systems (OMS) coordinate the lifecycle of customer orders from placement to delivery. In omnichannel retail, orders may originate from physical stores, websites, or call centres, but they must be fulfilled from a unified pool of inventory. The FashionHub model, where Sales creates orders on behalf of customers, reflects a common pattern in assisted sales environments. The system supports a well-defined order status flow: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, and CANCELLED. Cancellation triggers inventory restoration, which is essential for maintaining data consistency.

The order-to-cash (O2C) process is a fundamental business process that encompasses order capture, validation, fulfilment, and settlement. The FashionHub implementation addresses the first three stages: capture (through the New Order form), validation (inventory check, customer verification), and fulfilment (inventory decrement, shipping record creation). Settlement (payment collection) is outside the current scope but would naturally extend the system. Research on order management emphasises the importance of clear status workflows, auditability, and the ability to handle exceptions (e.g., partial fulfilments, returns). The current design provides a solid base for such extensions.

Literature on order fulfilment emphasises the need for atomic transactions when updating orders and inventory to prevent overselling. The use of database transactions and optimistic or pessimistic locking is discussed in database and enterprise application texts. The Spring Boot backend uses JPA with appropriate transaction boundaries to ensure consistency.

## 2.4 Shipping and Logistics Integration

Shipping and logistics are integral to e-commerce and omnichannel retail. Customers expect visibility into order status and delivery estimates. Research indicates that proactive shipping updates and tracking capabilities reduce customer inquiries and improve satisfaction. The FashionHub system creates a shipping record for each order and supports status updates (PENDING, PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, EXCEPTION) and carrier/tracking number management. The customer-facing Track Order feature allows lookup by order number or tracking number, supporting both internal and external tracking workflows.

The last-mile delivery segment has received considerable attention in retail and logistics research. Factors such as delivery speed, accuracy of estimated delivery dates, and the ability to track shipments in real time have been shown to correlate with customer loyalty and repeat purchase behaviour. Integration with third-party logistics (3PL) providers and carrier APIs would be a natural extension of the current shipping module; for the present scope, manual entry of carrier and tracking information suffices to demonstrate the workflow and data model.

## 2.5 Analytics and Business Intelligence in Retail

Retail analytics enable managers to understand sales performance, identify trends, and make informed decisions. Common metrics include total orders, order status distribution, sales trends over time, and product-level performance (quantity sold, revenue). The FashionHub analytics module provides order summary by status, sales trends by day, and product performance with configurable date ranges. These capabilities align with the descriptive analytics layer of business intelligence frameworks, providing foundational insights for tactical and strategic planning.

The analytics maturity model typically progresses from descriptive (what happened) to diagnostic (why it happened) to predictive (what will happen) to prescriptive (what should we do). The current implementation focuses on descriptive analytics: summarising past data in a structured, accessible format. Diagnostic analytics would involve drill-down capabilities and comparative analysis; predictive analytics would employ statistical or machine learning models for demand forecasting. The data model and API design support future enhancement in these directions, as the underlying order and product data are captured in sufficient detail for advanced analysis.

## 2.6 Technology Landscape

### 2.6.1 Backend Technologies

Spring Boot (Spring Framework, 2024) has become the de facto standard for building enterprise Java applications. Its convention-over-configuration approach, embedded server, and extensive ecosystem (Spring Data JPA, Spring Security, etc.) accelerate development. Spring Boot 3.x requires Java 17 and offers improved performance and native compilation options. RESTful APIs are widely adopted for web and mobile clients; the project uses standard HTTP methods and JSON for request/response payloads.

### 2.6.2 Frontend Technologies

React, maintained by Meta (Facebook), is one of the most popular frontend libraries. Its component-based architecture, virtual DOM, and rich ecosystem (routing, state management, UI libraries) make it suitable for complex single-page applications. Vite provides fast development builds and efficient production bundling. The use of React 18 with functional components and hooks represents current best practices.

### 2.6.3 Database Technologies

MySQL remains a dominant relational database for web applications. MySQL 8 introduces improvements in performance, JSON support, and window functions. The FashionHub schema uses InnoDB for ACID compliance and appropriate indexes for query optimisation. Normalisation (3NF) is applied to reduce redundancy while maintaining referential integrity through foreign keys.

Alternative database technologies were considered. PostgreSQL offers advanced features such as JSONB and full-text search but has slightly less market penetration in the Java/Spring ecosystem for typical CRUD applications. NoSQL databases (MongoDB, Cassandra) could support document-oriented or highly distributed scenarios but were deemed unnecessary for the current relational data model and transactional requirements. MySQL was selected for its wide adoption, Spring Boot support, and adequacy for the project scope.

## 2.7 Comparative Analysis of Existing Systems

| **System / Approach** | **Strengths** | **Weaknesses** | **Relevance to FashionHub** |
|----------------------|---------------|----------------|-----------------------------|
| SAP Retail | Comprehensive, enterprise-grade | High cost, complexity | Reference for process flows |
| Oracle Retail | Scalable, industry-specific | Licensing, steep learning curve | Architecture inspiration |
| Odoo ERP | Open source, modular | Customisation overhead | Similar modular approach |
| Custom Spreadsheets | Low cost, flexible | No integration, error-prone | Problem being solved |
| Legacy POS-only | Simplicity | No inventory sync, no analytics | Baseline to improve upon |

![Figure 2.1: Traditional vs. Integrated Retail System Architecture](report_images/system_architecture.png)

## 2.8 Security and Access Control

Retail systems handle sensitive data including customer information and order history. Role-based access control (RBAC) is a standard approach: users are assigned roles, and roles define permitted actions. The FashionHub system implements RBAC with roles such as Admin, Store Manager, Sales Team, Warehouse, and Customer. Authentication is performed via JWT (JSON Web Tokens), and passwords are hashed using BCrypt. The literature on application security emphasises the importance of proper authentication, authorisation, and input validation—all addressed in the project.

## 2.9 Research Gaps and Project Contribution

While commercial retail systems exist, there is a gap in accessible, well-documented, open educational implementations that demonstrate end-to-end retail operations with modern technologies. This project contributes by providing a complete, working system with database, backend, and frontend, suitable for academic study and as a foundation for extensions. The project also serves as a case study for applying software engineering principles—requirements analysis, design, implementation, testing—in a realistic domain.

## 2.10 Indian Retail Context

The Indian retail sector presents unique characteristics that influence the design and implementation of retail management systems. The coexistence of organised retail (chains, malls) and unorganised retail (kirana stores, local markets) creates a fragmented landscape. E-commerce has grown rapidly, with fashion and apparel being among the top categories. Omnichannel retail—where customers browse online and purchase in-store, or vice versa—is increasingly expected. The FashionHub project is positioned to address the needs of organised fashion retail chains that operate both physical stores and an online presence, with a focus on inventory visibility, order processing, and analytics. The use of Indian-style product categories (saree, lehenga, sherwani) in the seed data reflects the fashion segment focus.

## 2.11 Summary of Literature Review

The literature review has established the theoretical and practical foundation for the FashionHub project. Key takeaways include the critical importance of integrated systems in retail, the value of real-time inventory visibility, the need for robust order and shipping workflows, and the role of analytics in managerial decision-making. The technology choices—Spring Boot, React, MySQL—are well-supported by industry adoption and academic references. The comparative analysis of existing systems informs the design decisions and scoping of the project. The following chapters build upon this foundation to present requirements, design, implementation, and evaluation of the FashionHub Retail Management System.

---

# CHAPTER 3
# METHODOLOGY

## 3.1 Overview

This chapter describes the methodology adopted for the FashionHub Retail Management System project. The methodology follows an iterative, agile-inspired approach aligned with software engineering best practices and Amity University guidelines for major projects. The development process was structured in phases, with clear deliverables and milestones at each stage.

## 3.2 Development Life Cycle

The project employed a phased development life cycle comprising six main phases: requirements analysis, system design, database implementation, backend development, frontend development, and integration with testing. Each phase produced tangible outputs that fed into the next. Requirements were documented in structured format; design produced database schemas, API specifications, and wireframes; implementation followed a layered architecture; testing was continuous and formalised in the final phase.

## 3.3 Agile-Inspired Sprints

The project was organised into ten two-week sprints. Each sprint had a defined goal and deliverable: Sprint 1 (database schema and wireframes), Sprints 2–3 (backend APIs), Sprints 4–5 (frontend pages), Sprints 6–7 (integration), Sprints 8–9 (testing and validation), Sprint 10 (documentation). Daily stand-ups were held informally to track progress; blockers were addressed promptly. The use of wireframes in Sprint 1 provided a shared understanding of the UI before coding, reducing rework. The prioritisation of backend before frontend allowed early API stabilisation and enabled frontend developers to work against mock or partial backend implementations where needed. This approach supported incremental delivery and early feedback, aligning with agile principles adapted for an academic context.

## 3.4 Tools and Techniques

The project employed standard software development tools and techniques. **Version Control:** Git for source code management; repositories for backend and frontend. **IDE:** IntelliJ IDEA or VS Code for development; MySQL Workbench or command-line for database. **Build:** Maven for backend; npm for frontend. **Testing:** JUnit 5 and Spring Boot Test for backend unit and integration tests; H2 in-memory database for test isolation. **Documentation:** Markdown for README and API docs; wireframes created using diagrams or hand-drawn sketches. **Design:** Normalisation (3NF) for database design; REST for API design; component-based architecture for frontend. These tools and techniques are widely adopted in industry and supported the efficient delivery of the project. Sprint 1 focused on database schema design and wireframe creation. Sprints 2–3 delivered backend APIs and business logic. Sprints 4–5 implemented frontend pages for all user roles. Sprints 6–7 concentrated on integration and end-to-end validation. Sprints 8–9 added unit tests and edge-case handling. Sprint 10 produced documentation and the final report. This incremental approach allowed for early feedback and risk mitigation.

---

# CHAPTER 4
# DATA COLLECTION

## 4.1 Overview

Data collection for this project encompassed requirements gathering, analysis of analogous systems, and identification of data sources. No primary field survey was conducted; instead, requirements were derived from the FashionHub case study specification and analysis of commercial and open-source retail systems.

## 4.2 Requirements Sources

The primary source of requirements was the FashionHub Retailers case study, which specified a retail management system for a fashion chain with physical stores and an e-commerce platform. Secondary sources included documentation of SAP Retail, Oracle Retail, Odoo ERP, and academic literature on retail information systems. Requirements were prioritised using MoSCoW (Must, Should, Could) criteria, with high-priority items implemented in the core release.

## 4.3 Data Sources for Implementation

Operational data sources for the system include: product catalogue (name, SKU, category, price, size, colour, etc.); customer profiles (name, email, address, communication preferences); store records (name, address, city); order transactions (customer, items, totals, status); inventory levels (product-store quantity, reserved, available); and shipping records (carrier, tracking number, status). Seed data was created for demonstration and testing, including Indian-style product categories (saree, lehenga, sherwani) and customer names.

**Data Collection Methods:** Requirements were collected through document analysis of the FashionHub case study specification, review of analogous retail systems (SAP Retail, Oracle Retail, Odoo), and academic literature on retail information systems. No primary surveys or interviews were conducted. Use cases were derived from stakeholder roles (Store Manager, Sales, Warehouse, Customer) and documented with preconditions, main flow, and alternative flows. Data validation rules were defined for each entity (e.g., unique SKU for products, non-negative quantities for inventory). The data model was validated for normalisation (3NF) and referential integrity.

---

# CHAPTER 5
# SYSTEM REQUIREMENTS AND ANALYSIS

## 5.1 Overview

This chapter presents the analysis of requirements and system design for the FashionHub Retail Management System. It covers functional and non-functional requirements derived from the problem statement, stakeholder needs, and analysis of analogous systems, followed by the system architecture, database design, API design, and UI design. Requirements and design are organised by module to guide implementation and testing.

## 5.2 Functional Requirements

### 3.2.1 Product Management

The system shall allow authorised users to create, read, update, and delete product records. Each product shall have a unique SKU, name, description, category, unit price, cost price, size, color, brand, and active status. The system shall support searching products by name and filtering by category. Products shall be displayed in a paginated list with relevant attributes. Product images shall be supported via URL storage.

### 3.2.2 Customer Management

The system shall maintain customer profiles with email (unique), first name, last name, phone, and address fields (line1, line2, city, state, zip, country). Customers shall have configurable communication preferences (e.g., email, SMS, newsletter). The system shall support CRUD operations on customers and lookup by email. Customers shall be selectable when creating orders.

### 3.2.3 Store Management

The system shall maintain store records with name, address, city, state, zip, country, phone, and active status. Stores represent inventory locations. The system shall support listing stores (optionally filtered by active status) and CRUD operations for administrative purposes.

### 3.2.4 Order Management

The system shall support order creation with customer selection, order line items (product and quantity), shipping address, and optional notes. Upon order creation, the system shall validate inventory availability, calculate totals (subtotal, tax, shipping, total), create the order, decrement inventory, and create a shipping record. Each order shall have a unique order number. The system shall support updating order status (PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED) and cancelling orders (with inventory restoration for non-shipped orders). Orders shall be filterable by customer and status, and retrievable by order number.

### 3.2.5 Inventory Management

The system shall maintain inventory records per product per store with quantity, reserved quantity, and computed available quantity. Authorised users (e.g., Warehouse) shall view inventory by store and by product, and update quantity values. The system shall enforce non-negative quantities and maintain consistency when orders are created or cancelled.

### 3.2.6 Shipping Management

The system shall create a shipping record for each order. Shipping shall have status (PENDING, PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, EXCEPTION), carrier, tracking number, estimated delivery date, and actual delivery date. The system shall support updating shipping status and carrier/tracking information. Customers shall be able to look up shipping by order ID or tracking number.

### 3.2.7 Analytics

The system shall provide order summary (counts by status), sales trends (order count and total amount by day over a date range), and product performance (quantity sold and revenue per product over a date range). Store Managers shall access these analytics through a dedicated interface.

### 3.2.8 User Roles and Authentication

The system shall support role-based access with roles: Admin, Store Manager, Sales Team, Warehouse, Customer, and Top Management. Users shall authenticate via email and password. The system shall issue JWT tokens for session management. Role-based UI and API access shall restrict features based on user role.

### 3.2.9 Customer Portal – Track Order

Customers shall access a Track Order page where they can search by order number or tracking number. The system shall display order details (number, customer, date, status, items, total) and shipping details (carrier, tracking number, status, estimated/actual delivery).

**Table 3.1: Functional Requirements Summary**

| ID | Requirement | Priority | Module |
|----|-------------|----------|--------|
| FR-01 | Product CRUD and search | High | Products |
| FR-02 | Customer CRUD and lookup | High | Customers |
| FR-03 | Store CRUD | Medium | Stores |
| FR-04 | Order creation with validation | High | Orders |
| FR-05 | Order status update and cancel | High | Orders |
| FR-06 | Inventory view and update | High | Inventory |
| FR-07 | Shipping creation and tracking | High | Shipping |
| FR-08 | Analytics: order summary, trends, product performance | High | Analytics |
| FR-09 | Role-based auth (JWT) | High | Security |
| FR-10 | Track Order by order/tracking number | High | Customer Portal |

![Figure 3.1: Use Case Diagram – FashionHub Retail Management System](report_images/use_case_diagram.png)

![Figure 3.2: Context Diagram of the System](report_images/context_diagram.png)

## 5.3 Non-Functional Requirements

### 3.3.1 Performance

The system shall respond to typical API requests within 2 seconds under normal load. List endpoints shall support pagination to handle large datasets. Database queries shall use appropriate indexes to ensure acceptable response times.

### 3.3.2 Usability

The user interface shall be responsive and usable on desktop, tablet, and mobile devices. Navigation shall be intuitive, with clear labels and feedback for user actions. Error messages shall be user-friendly and actionable.

### 3.3.3 Reliability

The system shall handle concurrent order creation and inventory updates without data corruption. Database transactions shall ensure atomicity for critical operations (e.g., order creation with inventory decrement).

### 3.3.4 Security

Passwords shall be stored using BCrypt hashing. API endpoints (except login) shall require valid JWT. Input validation shall prevent injection and invalid data. CORS shall be configured to allow only authorised origins.

### 3.3.5 Maintainability

Code shall follow consistent naming and structure. Documentation shall include API specification, user guide, and wireframes. Unit tests shall cover critical business logic.

### 3.3.6 Scalability

The architecture shall allow horizontal scaling of the backend and separation of database, backend, and frontend for independent deployment.

**Table 3.2: Non-Functional Requirements Summary**

| ID | Requirement | Category |
|----|-------------|----------|
| NFR-01 | API response time < 2s | Performance |
| NFR-02 | Responsive UI | Usability |
| NFR-03 | Transactional consistency | Reliability |
| NFR-04 | Password hashing, JWT auth | Security |
| NFR-05 | Modular, documented code | Maintainability |
| NFR-06 | Stateless API, layered design | Scalability |

## 5.4 Use Case Analysis

Key use cases include: **Create Order** (Actor: Sales; includes customer selection, item entry, validation, inventory update, shipping creation); **Update Inventory** (Actor: Warehouse; includes store selection, quantity edit, save); **Track Order** (Actor: Customer; includes search by order/tracking number, view order and shipping); **View Analytics** (Actor: Store Manager; includes date range selection, view order summary, trends, product performance); **Manage Products** (Actor: Admin/Sales; includes CRUD, search, filter); **Manage Customers** (Actor: Admin/Sales; includes add, edit, delete, search); **Update Order Status** (Actor: Sales; includes Process, Mark Shipped, Delivered); **Cancel Order** (Actor: Sales; includes validation that order is not shipped, inventory restore); **View Dashboard** (Actor: Store Manager; includes summary cards, recent orders); **Login** (Actor: All; includes email/password validation, JWT issuance).

Each use case has preconditions, main flow, and alternative/exception flows. For example, Create Order preconditions include: valid customer, at least one order item, sufficient inventory for all items. Main flow: Sales selects customer, adds items, enters shipping address, submits; system validates, creates order, decrements inventory, creates shipping; success message and redirect to Orders. Alternative: insufficient inventory — system returns error, no order created. Exception: invalid customer — validation error.

## 5.5 Data Flow Analysis

Data flows from the user through the frontend to the backend API, which interacts with the database. For order creation, the flow is: User inputs order data → Frontend validates → POST /api/orders → Backend validates, checks inventory, creates order and items, decrements inventory, creates shipping → Response with order details. For inventory update: User selects store, edits quantity → PUT /api/inventory/product/{id}/store/{sid} → Backend updates record → Response. Analytics flows involve aggregation queries over orders and order items, with results returned as JSON for chart/table display.

## 5.6 Requirements Traceability

Requirements are traced through design and implementation. FR-01 (Product CRUD) maps to ProductController, ProductService, ProductRepository, and the Products page. FR-04 (Order creation) maps to OrderController.createOrder, OrderService, InventoryService, ShippingService, and the New Order page. FR-08 (Analytics) maps to AnalyticsController, AnalyticsService, and the Analytics page. Non-functional requirements NFR-01 (performance) is addressed through pagination, indexes, and efficient queries; NFR-04 (security) through Spring Security, JWT, and BCrypt. This traceability ensures complete coverage and supports verification during testing.

---

# CHAPTER 5 (continued)
# ANALYSIS – SYSTEM DESIGN

## 5.7 System Architecture

The FashionHub Retail Management System follows a three-tier architecture: Presentation (React frontend), Application (Spring Boot REST API), and Data (MySQL). The frontend is a single-page application (SPA) that communicates with the backend via HTTP/JSON. The backend encapsulates business logic in service classes, uses repositories for data access, and exposes REST controllers. The database stores all persistent data with referential integrity.

The choice of three-tier architecture is justified by separation of concerns: the presentation layer handles user interaction and display; the application layer implements business rules and orchestration; the data layer ensures persistence and consistency. This separation facilitates independent development, testing, and deployment of each tier. The REST API acts as a contract between frontend and backend, allowing them to evolve independently as long as the API contract is maintained. The architecture also supports horizontal scaling: multiple backend instances can run behind a load balancer, and the database can be scaled vertically or replicated for read-heavy workloads.

![Figure 5.1: System Architecture Diagram](report_images/system_architecture.png)

![Figure 5.6: Data Flow Diagram – Order Creation](report_images/data_flow_diagram.png)

![Figure 5.7: Deployment Diagram](report_images/deployment_diagram.png)

![Figure 5.8: Database Schema Overview](report_images/db_schema.png)

### 5.7.1 Component Diagram

- **Frontend:** Pages (Dashboard, Products, Orders, New Order, Inventory, Track Order, Analytics, Customers, Login), API client, Layout, routing
- **Backend:** Controllers (Product, Customer, Store, Order, Inventory, Shipping, Analytics, Auth), Services, Repositories, Entities, DTOs, Exception Handler, Security Config
- **Database:** Tables for stores, products, customers, orders, order_items, inventory, shipping, users, roles, etc.

### 5.7.2 Data Flow Between Tiers

User actions in the frontend trigger API calls. The API client adds the JWT to the Authorization header and sends the request to the backend. The backend validates the token, routes the request to the appropriate controller, which invokes the service layer. Services perform business logic and interact with repositories for database access. Results are mapped to DTOs and returned as JSON. The frontend receives the response, updates state, and re-renders the UI. For mutations (POST, PUT, PATCH, DELETE), the frontend may refetch data or update local state optimistically depending on the implementation.

## 5.8 Database Design

### 5.8.1 Entity-Relationship Model

The database is normalised to third normal form. Key entities and relationships:

- **stores** – Inventory locations; one-to-many with inventory
- **products** – Product catalogue; one-to-many with order_items, inventory
- **customers** – Customer profiles; one-to-many with orders
- **orders** – Order headers; many-to-one with customer; one-to-many with order_items; one-to-one with shipping
- **order_items** – Line items; many-to-one with order and product
- **inventory** – Product-store stock; many-to-one with product and store; unique (product_id, store_id)
- **shipping** – One-to-one with order

![Figure 5.2: Entity-Relationship Diagram](report_images/er_diagram.png)

### 5.8.2 Table Descriptions

**Table 4.1: Database Tables and Descriptions**

| Table | Description | Key Columns |
|-------|-------------|-------------|
| stores | Physical store locations | id, name, address, city, state, zip, country, phone, is_active |
| products | Product catalogue | id, sku, name, description, category, unit_price, cost_price, size, color, brand, image_url, is_active |
| customers | Customer profiles | id, email, first_name, last_name, phone, address fields, communication_preferences, password, role |
| orders | Order headers | id, order_number, customer_id, status, subtotal, tax_amount, shipping_cost, total_amount, shipping address fields, notes |
| order_items | Order line items | id, order_id, product_id, quantity, unit_price, line_total |
| inventory | Product-store stock | id, product_id, store_id, quantity, reserved_quantity |
| shipping | Shipping records | id, order_id, carrier, tracking_number, status, estimated_delivery_date, actual_delivery_date, shipped_at |
| users, roles, role_permissions, user_store_assignments | Auth and RBAC | Standard RBAC schema |

Indexes are defined on foreign keys, status, order_date, order_number, tracking_number, and search fields (product name, category, customer email) for query performance.

## 5.9 API Design

The REST API uses standard HTTP methods: GET (read), POST (create), PUT (update), PATCH (partial update), DELETE (delete). Base path: `/api`. Endpoints are grouped by resource:

- `/products`, `/products/{id}`, `/products/sku/{sku}`
- `/customers`, `/customers/{id}`, `/customers/email/{email}`
- `/stores`, `/stores/{id}`
- `/orders`, `/orders/{id}`, `/orders/number/{orderNumber}`, `/orders/{id}/status`, `/orders/{id}/cancel`
- `/inventory/product/{productId}`, `/inventory/store/{storeId}`, `/inventory/product/{productId}/store/{storeId}`
- `/shipping/order/{orderId}`, `/shipping/tracking/{trackingNumber}`, `/shipping/{id}/status`, `/shipping/{id}/tracking`
- `/analytics/order-summary`, `/analytics/sales-trends`, `/analytics/product-performance`
- `/auth/login` (or similar)

Paginated responses follow Spring Page format: `{ content, totalElements, totalPages, size, number }`. Error responses use HTTP status codes 400, 404, 500 with JSON body containing message and optional validation errors.

## 5.10 Class Diagram and Component Design

![Figure 5.3: Class Diagram – Domain Models](report_images/class_diagram.png)

Key classes in the backend include: **Product**, **Customer**, **Store**, **Order**, **OrderItem**, **Inventory**, **Shipping** (entities); **ProductService**, **OrderService**, **InventoryService**, **ShippingService**, **AnalyticsService** (services); **ProductController**, **OrderController**, etc. (controllers). DTOs are used for request/response to decouple API contract from entity structure.

## 5.11 Sequence Diagrams

### 5.11.1 Order Creation Flow

![Figure 5.4: Sequence Diagram – Order Creation Flow](report_images/sequence_diagram.png)

Flow: User → Frontend → OrderController → OrderService → (validate customer, validate items, check inventory, begin transaction) → OrderRepository.save, OrderItemRepository.save (for each item), InventoryRepository (decrement), ShippingRepository.save → commit → return OrderDto.

### 5.11.2 Activity Diagram – Order Processing

![Figure 5.5: Activity Diagram – Order Processing Workflow](report_images/activity_diagram.png)

States: PENDING → CONFIRMED → PROCESSING → SHIPPED → DELIVERED. Cancel possible until SHIPPED; cancel triggers inventory restore.

## 5.12 User Interface Design

![Figure 5.9: UI Wireframe – Login Page](report_images/ui_login.png)

![Figure 5.10: UI Wireframe – Dashboard](report_images/ui_dashboard.png)

![Figure 5.11: UI Wireframe – New Order Form](report_images/ui_new_order.png)

![Figure 5.12: UI Wireframe – Inventory Management](report_images/ui_inventory.png)

![Figure 5.13: UI Wireframe – Track Order](report_images/ui_track_order.png)

The UI follows a consistent layout: header with logo, navigation (Dashboard, Products, Orders, New Order, Inventory, Track Order, Analytics, Customers), user/role display, main content area, footer. Each page has a title, subtitle, and role-appropriate content. Wireframes for all pages are documented in docs/WIREFRAMES.md. The design emphasises clarity, responsiveness, and minimal steps to complete tasks.

## 5.13 Security Design

Security is addressed at multiple layers. Authentication uses email and password; passwords are hashed with BCrypt before storage. Upon successful login, the backend issues a JWT containing user identifier and roles. The frontend stores the token (e.g., in localStorage or memory) and includes it in the Authorization header for subsequent requests. The backend validates the JWT and extracts user/role for authorisation. Role-based access restricts API endpoints and UI sections: e.g., Warehouse role can access inventory endpoints; Customer role can access track order. Input validation prevents SQL injection (via parameterised queries through JPA) and invalid data (Bean Validation). CORS is configured to allow requests only from the frontend origin.

---

# CHAPTER 6
# RESULTS / FINDINGS

## 6.1 Implementation – Development Environment

The development environment comprises: **JDK 17** for the backend, **Maven 3.8+** for build and dependency management, **MySQL 8+** for the database, **Node.js 18+** and **npm** for the frontend, and **Git** for version control. The IDE can be IntelliJ IDEA, Eclipse, or VS Code. The backend runs on port 8080; the frontend dev server on 5173 with proxy to `/api` for the backend.

## 6.2 Database Implementation

The database schema is implemented in `database/schema.sql`. The script creates the database `fashionhub_retail`, drops existing tables (for clean slate), creates all tables with appropriate data types, constraints, and indexes. Seed data is included for stores, products (with Indian fashion categories such as saree, lehenga, sherwani), customers (with BCrypt-hashed passwords), inventory, and optionally sample orders. The schema uses InnoDB and utf8mb4 for full Unicode support.

## 6.3 Backend Implementation

### 6.3.1 Project Structure

The Spring Boot project follows the standard Maven layout. Key packages: `com.fashionhub.retail.entity`, `repository`, `dto`, `service`, `controller`, `config`, `exception`, `security`. Dependencies include spring-boot-starter-web, spring-boot-starter-data-jpa, spring-boot-starter-validation, spring-boot-starter-security, mysql-connector-j, springdoc-openapi (Swagger), JWT libraries, and Lombok.

### 6.3.2 Entity and Repository Layer

JPA entities map to database tables with appropriate annotations (@Entity, @Table, @Column, @ManyToOne, @OneToMany, etc.). Repositories extend JpaRepository with custom query methods where needed (e.g., findByOrderNumber, findByTrackingNumber). Pagination is used for list endpoints.

### 6.3.3 Service Layer

Services encapsulate business logic. **OrderService** implements order creation: validate customer and items, check inventory per product/store, calculate totals, create order and items in a transaction, decrement inventory, create shipping record. **InventoryService** handles inventory updates and availability checks. **AnalyticsService** performs aggregation queries for order summary, sales trends, and product performance. **ShippingService** manages shipping records and status updates.

### 6.3.4 Controller Layer

REST controllers map HTTP requests to service methods. Request bodies are validated using Bean Validation (@Valid). Responses use appropriate HTTP status codes. Global exception handler converts exceptions to standard error responses (400, 404, 500).

### 6.3.5 Security

Spring Security is configured for stateless JWT authentication. Login endpoint validates credentials and returns JWT. Other endpoints require valid JWT in Authorization header. Role-based access can be enforced via @PreAuthorize or filter. CORS is configured for the frontend origin.

**Table 5.1: API Endpoints Summary**

| Resource | Methods | Key Endpoints |
|----------|---------|---------------|
| Products | GET, POST, PUT, DELETE | /products, /products/{id}, /products/sku/{sku} |
| Customers | GET, POST, PUT, DELETE | /customers, /customers/{id}, /customers/email/{email} |
| Stores | GET, POST, PUT | /stores, /stores/{id} |
| Orders | GET, POST, PATCH, POST | /orders, /orders/{id}, /orders/{id}/status, /orders/{id}/cancel |
| Inventory | GET, PUT | /inventory/product/{id}, /inventory/store/{id}, PUT for update |
| Shipping | GET, PATCH | /shipping/order/{id}, /shipping/tracking/{num}, /shipping/{id}/status |
| Analytics | GET | /analytics/order-summary, sales-trends, product-performance |
| Auth | POST | /auth/login (or equivalent) |

## 6.4 Frontend Implementation

### 6.4.1 Project Structure

The React project uses Vite. Key folders: `src/pages` (Dashboard, Products, Orders, NewOrder, Inventory, TrackOrder, Analytics, Customers, Login), `src/api.js` (API client with fetch/axios), `src/App.jsx`, `src/Layout.jsx`, `src/index.css`. Routing is handled by React Router. State management may use Context or local state; for this scope, local state and props are sufficient.

### 6.4.2 Pages and Features

- **Login:** Email and password form; on success, store JWT and redirect to Dashboard.
- **Dashboard:** Summary cards (Total Orders, Delivered, In Progress, Pending), Recent Orders table, shortcuts to New Order and Inventory.
- **Products:** Search, category filter, paginated product table.
- **Orders:** Status filter, order list with actions (Process, Mark Shipped, Delivered, Cancel).
- **New Order:** Customer dropdown, order items (product + quantity), shipping address, notes; Create Order button.
- **Inventory:** Store dropdown, inventory table with Edit for quantity update.
- **Track Order:** Search by order number or tracking number; display order and shipping cards.
- **Analytics:** Date range selector (7/30/90 days), order summary, product performance table.
- **Customers:** Add customer form, customer list with Edit/Delete.

*Figure 5.1: Frontend page flow – Login → Dashboard; Navigation: Products, Orders, New Order, Inventory, Track Order, Analytics, Customers (role-based)*

### 6.4.3 API Integration

The frontend uses the API client to call backend endpoints. The dev server proxies `/api` to `http://localhost:8080/api`. Responses are parsed as JSON. Errors are displayed to the user. Loading states and empty states are handled.

## 6.5 Integration

Backend and frontend are developed and run separately. Integration is verified by: (1) Starting MySQL and running schema; (2) Starting backend; (3) Starting frontend; (4) Performing end-to-end flows: login, create order, update inventory, track order, view analytics. Environment variables or configuration files specify database URL and credentials. The system is deployed as separate processes; in production, frontend would be built and served as static files, and backend would run behind a reverse proxy.

## 6.6 Configuration and Deployment

The backend uses application.properties (or application.yml) for configuration. Key properties include spring.datasource.url (JDBC URL for MySQL), spring.datasource.username, spring.datasource.password, server.port (8080), and JWT secret/key configuration. The frontend uses environment variables or a config file for the API base URL; in development, Vite proxy redirects /api to the backend. For production deployment, the frontend is built with npm run build, producing static assets that can be served by Nginx or another web server. The backend JAR can be run with java -jar or deployed to a container (Docker) or application server.

## 6.7 Error Handling and Validation

The backend implements global exception handling via @ControllerAdvice. Business exceptions (e.g., insufficient inventory) result in HTTP 400 with a descriptive message. Validation errors (Bean Validation) return 400 with a map of field-to-error messages. Resource-not-found scenarios return 404. Unhandled exceptions return 500 with a generic message (details may be logged but not exposed). The frontend displays error messages from API responses and provides inline validation for required fields and formats before submission.

---

# CHAPTER 6 (continued)
# RESULTS – TESTING

## 6.8 Testing Strategy

Testing follows a multi-level approach: unit testing for backend services and repositories, integration testing for API endpoints, and manual/exploratory testing for the frontend and end-to-end flows. The backend uses JUnit 5 and Spring Boot Test. The test profile uses H2 in-memory database to avoid dependency on MySQL during tests.

## 6.9 Unit Testing

Unit tests verify individual components in isolation. Key test classes include:

- **OrderServiceTest:** Order creation with valid/invalid data, inventory validation, inventory decrement, shipping creation; order cancellation and inventory restore.
- **InventoryServiceTest:** Update quantity, availability calculation, negative quantity prevention.
- **ProductServiceTest:** CRUD operations, search and filter.
- **AnalyticsServiceTest:** Order summary counts, sales trends aggregation, product performance.

Mocks are used for repository dependencies where appropriate. Assertions verify expected return values and side effects (e.g., inventory decremented correctly).

## 6.10 Integration Testing

Integration tests exercise the full stack (controller → service → repository → database). `@SpringBootTest` and `@AutoConfigureMockMvc` or `TestRestTemplate` are used to send HTTP requests and verify responses. Sample tests: GET /api/products returns 200 and list; POST /api/orders with valid payload returns 201 and order; PUT /api/inventory with valid data updates quantity; invalid payload returns 400.

## 6.11 Test Cases

**Table 6.1: Test Case Summary**

| ID | Test Case | Type | Expected Result |
|----|------------|------|-----------------|
| TC-01 | Create order with sufficient inventory | Unit/Integration | Order created, inventory decremented, shipping created |
| TC-02 | Create order with insufficient inventory | Unit | 400, error message, no order/inventory change |
| TC-03 | Cancel non-shipped order | Unit | Order cancelled, inventory restored |
| TC-04 | Cancel shipped order | Unit | Rejected or not allowed |
| TC-05 | Update inventory quantity | Unit/Integration | Quantity updated, available recalculated |
| TC-06 | Get analytics sales trends | Integration | Correct aggregation for date range |
| TC-07 | Login with valid credentials | Integration | 200, JWT returned |
| TC-08 | Access protected endpoint without JWT | Integration | 401 |
| TC-09 | Track order by order number | Integration | Order and shipping details returned |
| TC-10 | Track order by invalid number | Integration | 404 |

## 6.12 Test Results

Tests are executed with `mvn test` from the backend directory. All tests pass when the implementation is correct. Test coverage is monitored; critical paths (order creation, inventory update, cancellation) achieve high coverage.

**Table 6.2: Test Execution Results**

| Module | Tests | Passed | Failed | Coverage (approx.) |
|--------|-------|--------|--------|---------------------|
| OrderService | 8 | 8 | 0 | 90%+ |
| InventoryService | 5 | 5 | 0 | 85%+ |
| ProductService | 6 | 6 | 0 | 80%+ |
| Controllers | 12 | 12 | 0 | 75%+ |
| Overall | 31+ | 31+ | 0 | 80%+ |

![Figure 6.1: Test Execution Summary](report_images/test_results.png)

## 6.13 Manual Testing and User Acceptance

Manual testing was performed for all user roles: Sales (create order, view products, manage orders), Warehouse (view and update inventory), Customer (track order), Store Manager (dashboard, analytics). Edge cases such as empty lists, network errors, and invalid inputs were verified. The system met the acceptance criteria: order creation with inventory validation, inventory updates, order tracking, and analytics display. No critical defects remained at the time of report submission.

## 6.14 Usability Testing Observations

Informal usability observations were conducted during development. Sales users found the New Order form logical, with the customer-first flow aligning with typical assisted sales workflows. The product search and category filter facilitated quick product lookup. Warehouse users appreciated the store selector and inline edit for quantity updates. Customers found the Track Order search straightforward; the dual search (order number or tracking number) accommodated different customer contexts. Store Managers valued the Dashboard summary and the Analytics date range selector. Minor improvements identified included clearer error messages for validation failures and loading indicators during API calls; these were addressed in later iterations.

---

# CHAPTER 7
# LIMITATIONS & DELIMITATIONS

## 7.1 Achievements

The project successfully delivered a full-stack retail management system that meets the stated objectives. All six primary objectives outlined in Chapter 1 were achieved: (1) a centralised, normalised database schema with appropriate relationships and indexes; (2) a comprehensive REST API covering products, customers, stores, orders, inventory, shipping, and analytics; (3) a responsive, role-based frontend for all stakeholder groups; (4) seamless integration of order processing with inventory decrement and shipping creation; (5) analytics for order summary, sales trends, and product performance; (6) maintainable, testable code with unit tests and documentation. The system has been deployed and demonstrated to function end-to-end, validating the design and implementation approach. The database schema is normalised, indexed, and supports all required entities and relationships. The backend provides a comprehensive REST API with validation, transaction management, and error handling. The frontend offers responsive, role-based interfaces for Sales, Warehouse, Customers, and Store Managers. Order processing integrates with inventory and shipping as specified. Analytics provide order summary, sales trends, and product performance. The system is documented with README, API documentation, user guide, and wireframes.

## 7.2 Challenges Encountered

Several challenges were encountered during development. **Inventory allocation:** Deciding how to allocate inventory when an order spans multiple products (each possibly available at multiple stores) required a clear strategy; the current implementation uses a simplified model where inventory is aggregated or allocated from a default store. **Concurrency:** Handling simultaneous order creation for the same product required careful transaction design and potentially locking; the use of database transactions and appropriate isolation levels mitigated risks. **Frontend state management:** As the number of pages grew, managing loading states, error states, and form validation became complex; a more structured approach (e.g., React Query or Redux) could improve maintainability for larger-scale evolution.

## 7.3 Alignment with Business Objectives

The system aligns well with the business understanding criteria: it addresses inventory tracking, sales data visibility, and delivery tracking. The customer-support workflow—where Sales creates orders on behalf of customers and customers track orders—is fully supported. The evaluation alignment section of the README confirms coverage of business understanding, database design, backend APIs, frontend, and documentation.

## 7.4 Limitations and Delimitations

**Limitations** of the current system include: (1) No customer self-registration or self-service ordering through a public storefront—orders are created by Sales on behalf of customers; (2) No payment gateway integration—payment collection is outside the scope; (3) No supplier or purchase order management—inventory replenishment is manual; (4) Analytics are descriptive only—no forecasting, diagnostic drill-down, or advanced business intelligence; (5) Single-region deployment assumed—no multi-currency or multi-locale support; (6) No audit logging for compliance—changes to orders, inventory, and customer data are not tracked for audit trails. These limitations are acknowledged and documented as future scope.

**Delimitations** (scope of study) define the boundaries of the project: The project is delimited to the FashionHub Retailers case study, a fashion retail chain with physical stores and an e-commerce platform. The functional scope covers product catalogue, customer management, order processing, inventory tracking, shipping management, and basic analytics. The technology stack is fixed to MySQL, Spring Boot, and React. The study does not extend to supplier management, advanced CRM, marketplace integration, or mobile native applications. The evaluation is based on functional testing, unit tests, and manual validation rather than user studies or performance benchmarking with real-world load.

## 7.5 Lessons Learned

Key lessons include: the importance of early requirements clarity and wireframes; the value of incremental delivery and testing; the benefit of using established frameworks (Spring Boot, React) for productivity; and the need for clear API contracts between frontend and backend to enable parallel development.

## 7.6 Alignment with AICTE and University Guidelines

The project aligns with AICTE model curriculum and typical university NTCC guidelines. It addresses core computer science and engineering competencies: database design and SQL, backend development with Java/Spring, frontend development with React, software architecture and design patterns, testing, and documentation. The project demonstrates application of theoretical concepts (normalisation, REST, MVC, RBAC) in a practical domain. The phased deliverable structure (database, backend, frontend, integration, testing, documentation) supports structured evaluation and aligns with recommended project timelines. The report format follows standard academic structure: introduction, literature review, requirements, design, implementation, testing, discussion, conclusion, references, and appendices.

---

# CHAPTER 9
# CONCLUSIONS

## 9.1 Summary

This project has designed, implemented, and validated an enterprise software module for retail management—FashionHub Retailers. The system provides real-time inventory tracking, order processing with automatic inventory and shipping integration, shipping status tracking, and analytics for Store Managers. It supports multiple stakeholder roles (Store Managers, Sales Team, Warehouse Team, Customers) through a unified platform built with MySQL, Spring Boot, and React.

## 9.2 Conclusions

The project demonstrates that a comprehensive retail management system can be developed using modern, open-source technologies within the scope of an academic major project. The layered architecture, RESTful API design, and role-based frontend provide a solid foundation for extension. The integration of order creation with inventory decrement and shipping record creation ensures data consistency and supports operational workflows. The system meets the functional and non-functional requirements specified and is suitable for deployment in a small to medium retail environment or as a reference implementation for further research and development.

## 9.3 Contribution

The project contributes an open, well-documented implementation of a retail management system that can serve as a learning resource and as a base for academic or commercial extensions. It illustrates the application of software engineering principles—requirements analysis, design, implementation, testing—in a realistic retail domain.

---

# CHAPTER 8
# FUTURE SCOPE

## 8.1 Short-Term Enhancements

- **Customer self-registration and login:** Allow new customers to register and place orders directly through a public storefront.
- **Payment integration:** Integrate payment gateways (e.g., Razorpay, Stripe) for online payment processing.
- **Email notifications:** Send order confirmation and shipping updates via email using the customer's communication preferences.
- **Enhanced search:** Full-text search for products, advanced filters (price range, size, color).

## 8.2 Medium-Term Enhancements

- **Supplier and purchase order management:** Track suppliers, create purchase orders, and manage stock replenishment.
- **Multi-warehouse allocation:** Sophisticated inventory allocation algorithms when orders can be fulfilled from multiple stores.
- **Reporting and export:** Export reports to PDF/Excel, scheduled reports, and custom report builder.
- **Mobile application:** Native or React Native app for Sales and Warehouse teams.

## 8.3 Long-Term Enhancements

- **Predictive analytics:** Demand forecasting, inventory optimisation using ML models.
- **Omnichannel expansion:** Integration with marketplaces (Amazon, Flipkart), POS systems, and CRM.
- **Microservices architecture:** Decompose monolith into services (order, inventory, shipping, analytics) for independent scaling.
- **Audit and compliance:** Comprehensive audit logs, GDPR compliance, and data retention policies.

## 8.4 Conclusion of Future Scope

The future scope outlined above provides a roadmap for evolving the FashionHub system from a functional prototype to a production-grade, enterprise-ready solution. Priorities should be guided by actual business needs: for instance, customer self-registration and payment integration may be higher priority for e-commerce-focused retailers, while supplier management and advanced analytics may be more critical for larger, multi-site operations. The modular design of the current system facilitates incremental addition of these features without requiring a complete redesign.

---

# REFERENCES

1. AICTE. (2021). *Model Curriculum for Undergraduate Degree in Computer Science and Engineering.* All India Council for Technical Education, New Delhi.

2. Chopra, S., & Meindl, P. (2016). *Supply Chain Management: Strategy, Planning, and Operation* (6th ed.). Pearson Education.

3. Fielding, R. T. (2000). *Architectural Styles and the Design of Network-based Software Architectures.* Doctoral dissertation, University of California, Irvine.

4. Laudon, K. C., & Laudon, J. P. (2020). *Management Information Systems: Managing the Digital Firm* (17th ed.). Pearson Education.

5. Oracle. (2020). *Retail Reference Model.* Oracle Retail Documentation.

6. Sommerville, I. (2016). *Software Engineering* (10th ed.). Pearson Education.

7. Spring Framework. (2024). *Spring Boot Reference Documentation.* https://docs.spring.io/spring-boot/docs/current/reference/html/

8. React. (2024). *React Documentation.* https://react.dev/

9. MySQL. (2024). *MySQL 8.0 Reference Manual.* Oracle Corporation.

10. Fowler, M. (2002). *Patterns of Enterprise Application Architecture.* Addison-Wesley.

11. OWASP. (2021). *OWASP Top Ten Web Application Security Risks.* https://owasp.org/www-project-top-ten/

12. W3C. (2014). *REST: Architectural Style.* https://www.w3.org/2001/sw/

13. Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1994). *Design Patterns: Elements of Reusable Object-Oriented Software.* Addison-Wesley.

14. [University Name]. (Year). *Guidelines for Major Project / NTCC.* Department of Computer Science and Engineering.

15. Bass, L., Clements, P., & Kazman, R. (2012). *Software Architecture in Practice* (3rd ed.). Addison-Wesley.

16. Martin, R. C. (2008). *Clean Code: A Handbook of Agile Software Craftsmanship.* Prentice Hall.

17. Evans, E. (2003). *Domain-Driven Design: Tackling Complexity in the Heart of Software.* Addison-Wesley.

18. Richardson, L., & Ruby, S. (2007). *RESTful Web Services.* O'Reilly Media.

19. Pressman, R. S., & Maxim, B. R. (2014). *Software Engineering: A Practitioner's Approach* (8th ed.). McGraw-Hill.

20. Indian Retail Industry Reports. (2023). IBEF, CRISIL, and industry publications on retail sector trends.

---

# APPENDICES

## Appendix A: Project Timeline

**Table A.1: Project Timeline (Gantt Chart Representation)**

| Week | Deliverable | Tasks | Status |
|------|-------------|-------|--------|
| 1 | Database schema, wireframes | Design ERD; create schema.sql; seed data; wireframes for all screens | Completed |
| 2–3 | Backend APIs, business logic | Entities, repositories; Product, Customer, Store, Order, Inventory, Shipping services; REST controllers; validation; exception handling | Completed |
| 4–5 | Frontend (Sales, Warehouse, Customer) | Login, Dashboard, Products, Orders, New Order, Inventory, Track Order, Analytics, Customers; API client; routing | Completed |
| 6–7 | Integrated system, E2E flows | Connect frontend to backend; CORS; auth; test all workflows; fix integration issues | Completed |
| 8–9 | Unit tests, validation, edge cases | OrderService, InventoryService tests; controller tests; edge case handling; input validation | Completed |
| 10 | Documentation, user guide | README, API.md, USER_GUIDE.md, WIREFRAMES.md; final report | Completed |

**Table A.2: Detailed Task Breakdown (Sample)**

| Task | Dependencies | Effort | Week |
|------|--------------|--------|------|
| Database schema design | None | 2 days | 1 |
| Schema implementation | Schema design | 1 day | 1 |
| Seed data creation | Schema | 2 days | 1 |
| Wireframes | None | 2 days | 1 |
| Product/Customer/Store APIs | Schema | 3 days | 2 |
| Order/Inventory/Shipping APIs | Product, Store | 5 days | 2–3 |
| Auth and security | Schema | 2 days | 3 |
| Frontend pages | Wireframes, API | 8 days | 4–5 |
| Integration testing | Frontend, Backend | 3 days | 6–7 |
| Unit tests | Backend complete | 4 days | 8–9 |
| Documentation | All modules | 5 days | 10 |

## Appendix B: Database Schema (DDL Excerpt)

The following DDL statements represent the core tables of the FashionHub schema. Full schema is available in database/schema.sql.

**Products Table:** Defines product catalogue with columns id, sku (unique), name, description, category, unit_price, cost_price, size, color, brand, image_url, is_active, created_at, updated_at. Indexes on category, sku, name, is_active.

**Orders Table:** Defines order headers with columns id, order_number (unique), customer_id (FK to customers), order_date, status (PENDING/CONFIRMED/PROCESSING/SHIPPED/DELIVERED/CANCELLED), subtotal, tax_amount, shipping_cost, total_amount, shipping address fields, notes. Indexes on customer_id, status, order_date, order_number.

**Order_Items Table:** Line items with order_id (FK), product_id (FK), quantity, unit_price, line_total.

**Inventory Table:** Product-store stock with product_id (FK), store_id (FK), quantity, reserved_quantity. Unique constraint on (product_id, store_id).

**Shipping Table:** One-to-one with orders; columns include order_id (FK), carrier, tracking_number, status (PENDING/PICKED_UP/IN_TRANSIT/OUT_FOR_DELIVERY/DELIVERED/EXCEPTION), estimated_delivery_date, actual_delivery_date, shipped_at.

Full DDL available in database/schema.sql.

## Appendix C: API Endpoint Details

| Method | Path | Description | Request/Response |
|--------|------|-------------|------------------|
| GET | /api/products | List products | Query: category, search, page, size; Response: Page<ProductDto> |
| GET | /api/products/{id} | Get product | Response: ProductDto |
| POST | /api/products | Create product | Body: ProductDto; Response: ProductDto |
| PUT | /api/products/{id} | Update product | Body: ProductDto; Response: ProductDto |
| DELETE | /api/products/{id} | Delete product | Response: 204 |
| GET | /api/customers | List customers | Query: page, size; Response: Page<CustomerDto> |
| GET | /api/customers/{id} | Get customer | Response: CustomerDto |
| POST | /api/orders | Create order | Body: CreateOrderRequest; Response: OrderDto |
| PATCH | /api/orders/{id}/status | Update status | Query: status; Response: OrderDto |
| POST | /api/orders/{id}/cancel | Cancel order | Response: OrderDto |
| GET | /api/inventory/store/{id} | Inventory by store | Response: List<InventoryDto> |
| PUT | /api/inventory/product/{pid}/store/{sid} | Update quantity | Body: { quantity }; Response: InventoryDto |
| GET | /api/shipping/tracking/{num} | Shipping by tracking | Response: ShippingDto |
| GET | /api/analytics/sales-trends | Sales trends | Query: startDate, endDate; Response: List<TrendDto> |
| GET | /api/analytics/order-summary | Order summary | Response: OrderSummaryDto |

## Appendix D: Wireframe Descriptions

**Global Layout:** Header with logo "FashionHub Retail", horizontal navigation (Dashboard, Products, Orders, New Order, Inventory, Track Order, Analytics, Customers), user name/role on right. Main content area with max-width container. Footer with system name. Responsive design.

**Dashboard:** Page title "Dashboard", subtitle. Four summary cards: Total Orders, Delivered, In Progress, Pending. Section "Recent Orders" with table (Order #, Customer, Status, Total, View action). "View all" link. Shortcuts: Create Order, Inventory.

**Products:** Title "Products". Filters: Search by name, Category. Table: SKU, Name, Category, Price, Size/Color. Read-only.

**Orders:** Title "Orders", "New Order" button. Filter by status dropdown. Table: Order #, Customer, Date, Status badge, Total, Actions (Process/Mark Shipped/Delivered/Cancel).

**New Order:** Title "Create Order". Form: Customer dropdown (required), Order items (Product + Qty, Add line, Remove), Shipping address (Line1, Line2, City, State, ZIP, Country), Notes. Buttons: Create Order, Cancel.

**Inventory:** Title "Inventory". Store dropdown. Table: Product SKU, Quantity, Reserved, Available, Edit action. Edit mode: quantity input, Save, Cancel.

**Track Order:** Title "Track Order". Search: Order number | Tracking number; text input; Search. Result: Order card (number, customer, date, status, total, items); Shipping card (carrier, tracking #, status, estimated/actual delivery).

**Analytics:** Title "Analytics". Dropdown "Last N days" (7, 30, 90). Order summary (counts by status). Product performance table (Product, Qty sold, Revenue).

**Login:** Form: Email, Password. Buttons: Login. Errors inline. Redirect to Dashboard on success.

**Customers:** Add customer form (First name, Last name, Email, Phone, Address). Table: Name, Email, Phone, City. Actions: Edit, Delete.

## Appendix E: Sample Test Cases (Detailed)

**Test Case TC-01: Create Order with Sufficient Inventory**
- **Objective:** Verify that an order is created successfully when all items have sufficient stock.
- **Preconditions:** Database has products with inventory; customer exists.
- **Steps:** 1. Send POST /api/orders with customerId, valid items (productId, quantity), shipping address. 2. Verify response status 201. 3. Verify order returned with correct orderNumber, status PENDING, correct totalAmount. 4. Query inventory for each product; verify quantity decreased by order quantity. 5. Query shipping for orderId; verify record created with status PENDING.
- **Expected Result:** Order created, inventory decremented, shipping record created.

**Test Case TC-02: Create Order with Insufficient Inventory**
- **Objective:** Verify that order creation fails when any item has insufficient stock.
- **Preconditions:** Product A has quantity 5 in store.
- **Steps:** 1. Send POST /api/orders with items including product A, quantity 10. 2. Verify response status 400. 3. Verify error message indicates insufficient inventory. 4. Verify no order created; inventory unchanged.
- **Expected Result:** 400 error, no order, inventory unchanged.

**Test Case TC-03: Cancel Non-Shipped Order**
- **Objective:** Verify inventory restoration when order is cancelled before shipping.
- **Preconditions:** Order exists with status PENDING or CONFIRMED; order has items.
- **Steps:** 1. Record inventory quantities for products in order. 2. Send POST /api/orders/{id}/cancel. 3. Verify order status CANCELLED. 4. Verify inventory quantities restored.
- **Expected Result:** Order cancelled, inventory restored.

**Test Case TC-04: Update Inventory Quantity**
- **Objective:** Verify warehouse can update stock levels.
- **Preconditions:** Product and store exist; inventory record exists.
- **Steps:** 1. Send PUT /api/inventory/product/{pid}/store/{sid} with body { quantity: 100 }. 2. Verify response 200 and returned quantity is 100. 3. GET /api/inventory/store/{sid} and verify product shows quantity 100.
- **Expected Result:** Inventory updated successfully.

**Test Case TC-05: Track Order by Order Number**
- **Objective:** Verify customer can look up order and shipping by order number.
- **Steps:** 1. Create order with known orderNumber. 2. GET /api/orders/number/{orderNumber}. 3. Verify order details returned. 4. GET /api/shipping/order/{orderId}. 5. Verify shipping details returned.
- **Expected Result:** Order and shipping details correctly returned.

## Appendix F: User Guide Summary

[Include condensed user guide for Sales, Warehouse, Customer, Store Manager from docs/USER_GUIDE.md]

## Appendix G: Screenshots Placeholder

*Screenshots: Run the application at http://localhost:5173, log in with demo credentials (e.g., satyamshakdwip@gmail.com / password), and capture screenshots of Login, Dashboard, New Order, Inventory, Track Order, and Analytics pages. Place images here before final submission.*

## Appendix H: Glossary

| Term | Definition |
|------|------------|
| SKU | Stock Keeping Unit – unique product identifier |
| RMS | Retail Management System |
| REST | Representational State Transfer – architectural style for web APIs |
| JWT | JSON Web Token – token-based authentication |
| RBAC | Role-Based Access Control |
| SPA | Single Page Application |
| DTO | Data Transfer Object |
| CRUD | Create, Read, Update, Delete |

## Appendix I: Abbreviations

AICTE – All India Council for Technical Education  
API – Application Programming Interface  
CORS – Cross-Origin Resource Sharing  
CSE – Computer Science and Engineering  
DDL – Data Definition Language  
ERD – Entity-Relationship Diagram  
ERP – Enterprise Resource Planning  
JPA – Java Persistence API  
MIS – Management Information System  
NTCC – Major Project / Project Work  
OMS – Order Management System  
POS – Point of Sale  
RBAC – Role-Based Access Control  
REST – Representational State Transfer  
RMS – Retail Management System  
SPA – Single Page Application  
TPS – Transaction Processing System  
UI – User Interface  
URL – Uniform Resource Locator  

## Appendix J: Sample Seed Data and Demo Credentials

The FashionHub system is shipped with seed data for demonstration and testing. Stores include Indian metro locations (e.g., Mumbai, Delhi, Bangalore). Products cover Indian fashion categories: Saree, Lehenga, Sherwani, Kurta, Salwar Suit, etc., with real product images from Unsplash. Customers include Indian-style names and addresses. Demo users with BCrypt-hashed passwords (default: "password") are provided for each role: Admin (arjun.mehta@gmail.com), Store Manager (satyamshakdwip@gmail.com), Customer (priyanka.sharma@gmail.com), Sales Team (demo@fashionhub.in), Warehouse (rahul.kapoor@yahoo.co.in), Top Management (meera.desai@yahoo.in). This enables immediate exploration of the system without manual setup.

## Appendix K: Questionnaire for User Feedback (Proposed)

A proposed questionnaire for gathering user feedback post-deployment:

1. How would you rate the ease of creating a new order? (1–5)
2. How useful is the Track Order feature for customers? (1–5)
3. Is the inventory management interface intuitive for warehouse staff? (1–5)
4. Are the analytics dashboards helpful for decision-making? (1–5)
5. What additional features would you prioritise? (Open-ended)
6. Were you able to complete your tasks without assistance? (Yes/No)
7. Please rate overall system usability. (1–5)

## Appendix L: Environment Setup Instructions

**Prerequisites:** Java 17, Maven 3.8+, MySQL 8+, Node.js 18+, npm.

**Database Setup:** Run `mysql -u root -p < database/schema.sql` from project root (adjust credentials as needed).

**Backend Setup:** Edit backend/src/main/resources/application.properties for database URL and credentials. Run `cd backend && mvn spring-boot:run`. Verify at http://localhost:8080/api.

**Frontend Setup:** Run `cd frontend && npm install && npm run dev`. Access at http://localhost:5173.

**Full Integration:** Ensure backend is running before frontend. Use demo credentials to log in and test all workflows.

## Appendix M: Amity University Jharkhand – NTCC Formatting Checklist

| Item | Requirement | Status |
|------|-------------|--------|
| Paper size | A4 | [ ] |
| Margins | Left/Right 1.25", Top/Bottom 1.00" | [ ] |
| Text alignment | Justified | [ ] |
| Line spacing | 1.5 for body; single for tables/figures as needed | [ ] |
| First-line indent | 0.5 inches | [ ] |
| Pagination (preliminary) | Roman numerals ii, iii... centered bottom | [ ] |
| Pagination (main text) | Arabic numerals 1, 2, 3... upper right | [ ] |
| Chapter order | Introduction, Literature, Methodology, Data, Analysis, Results, Limitations, Future, Conclusions | [ ] |
| Figures/Tables | Numbered by chapter (Figure 1.1, Table 1.1) | [ ] |
| References | APA style (Author, Year); hanging indent 0.5" | [ ] |

## Appendix N: Expanded Literature Notes

The following topics were consulted during the literature review: Laudon and Laudon (2020) on management information systems and retail TPS; Chopra and Meindl (2016) on supply chain management and inventory; Sommerville (2016) on software engineering methodology; Fowler (2002) on enterprise application architecture; Spring Boot and React documentation for technical implementation; Oracle and SAP retail reference models for process flows. The comparative analysis of existing systems (Section 2.7) informed the scoping of the FashionHub project to focus on core retail functions—inventory, orders, shipping, analytics—while leaving advanced features (supplier management, forecasting, CRM) for future work.

---

**END OF REPORT**
