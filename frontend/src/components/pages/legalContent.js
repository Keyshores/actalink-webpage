// Content sourced from the official Actalink About Us, Terms Draft, and Privacy Draft documents.
// Body syntax:
//   Blank line separates paragraphs.
//   Lines starting with "- " render as a bulleted list.
//   Lines starting with "### " render as a sub-heading.

const COMPANY = {
  name: "Actalink Limited",
  address:
    "249 High Street North, Suite 18 Equity Chambers, Poole, United Kingdom, BH15 1DX",
  number: "16721577",
};

export const ABOUT = {
  eyebrow: "About Us",
  title: "Money should move as freely as the internet.",
  intro:
    "Actalink is the payment interface layer for programmable money — infrastructure powering the complete lifecycle of stablecoin payments, from storing assets and funding accounts to accepting payments and spending anywhere cards are accepted.",
  sections: [
    {
      heading: "Why we do what we do",
      body: "Actalink connects every stage of the payment journey through a single, interoperable platform, allowing developers, fintechs, merchants and consumers to build on programmable money with one technology stack.\n\nWe believe value should move as freely, instantly and openly as information does today — without borders, intermediaries or friction.",
    },
    {
      heading: "A non-custodial technology provider",
      body: "Actalink is a non-custodial technology provider. We don't hold customer funds, custody assets, or provide regulated financial services — you stay in control of your digital assets at every step.",
    },
    {
      heading: "What we value",
      body: "- Transparency — clear, honest infrastructure you can trust\n- Control — your keys, your funds, your data\n- Innovation — pushing programmable money forward\n- Interoperability — one stack across every chain and product",
    },
    {
      heading: "Let's talk",
      body: "Get in touch at hello@acta.link.",
    },
  ],
};

export const TERMS = {
  eyebrow: "Legal",
  title: "Terms & Conditions",
  updated: "Effective 6 August 2026",
  intro: `${COMPANY.name} (Company No. ${COMPANY.number}). Registered office: ${COMPANY.address}. Contact: hello@acta.link.`,
  sections: [
    {
      heading: "1. Introduction and Acceptance of Terms",
      body: `### 1.1 About Actalink
These Terms are between you and Actalink Limited (Company No. ${COMPANY.number}), ${COMPANY.address}. Email: hello@acta.link.

Actalink develops software that enables businesses, developers and consumers to interact with blockchain payment networks. Actalink provides software only and, unless expressly stated otherwise, is not a bank, payment institution, electronic money institution, money transmitter, crypto exchange, custodian, investment adviser, broker, or financial intermediary. Actalink does not hold customer funds, private keys, or control users' digital assets.

### 1.2 Scope of these Terms
These Terms apply to all Actalink websites, applications, APIs and services, including:
- acta.link
- app.acta.link
- checkout.acta.link
- docs.acta.link
- app.bexowallet.com

They also apply to all current and future products unless separate product-specific terms apply. Where there is a conflict, the product-specific terms prevail.

### 1.3 Our Services
Actalink provides software that enables users to create blockchain payment requests, payment links, integrate APIs, receive supported stablecoins, manage payments, connect wallets and use supported blockchain features. Actalink does not issue, custody or control digital assets, guarantee blockchain settlement, or execute transactions on users' behalf. All blockchain transactions are authorised by users through their own or supported third-party wallets.

### 1.4 Acceptance of Terms
By using the Services, you agree to these Terms, which form a legally binding electronic agreement. Continued use of the Services constitutes acceptance of any updated Terms.

### 1.5 Changes to these Terms
We may update these Terms to reflect legal, regulatory, security or operational changes. The latest version will be published on our website, and material updates may be notified electronically. Continued use of the Services after changes take effect means you accept the revised Terms.

### 1.6 Privacy
Your use of the Services is also governed by our Privacy Policy, which explains how we collect, use and protect your personal information.

### 1.7 No Professional Advice
Information provided through the Services is for general information only and does not constitute legal, tax, accounting, financial, investment or regulatory advice. You are responsible for obtaining independent professional advice where required.

### 1.8 Blockchain Networks
The Services interact with public blockchain networks operated by third parties. Actalink does not own or control these networks and cannot guarantee transaction confirmation, network availability, fees, speed, security or uptime. Blockchain networks may experience congestion, forks, upgrades or outages beyond our control.`,
    },
    {
      heading: "2. Eligibility, Accounts and Product Access",
      body: `### 2.1 Eligibility
By using the Services, you represent that you: are at least 18 years old (or the age of legal majority where you live); have legal capacity to enter into these Terms; will comply with applicable laws; and are legally permitted to use blockchain and digital asset services. If you use the Services on behalf of an organisation, you confirm you have authority to bind that organisation.

### 2.2 Restricted Persons
You may not use the Services if you are subject to sanctions, located where the Services are prohibited, acting for a sanctioned person, or your use would violate applicable law. Actalink may suspend or terminate access to comply with legal or regulatory obligations.

### 2.3 Account Registration
Some Services require an account, which may be created using email, Google, supported social login or other approved authentication methods. You must provide accurate, current information and keep it updated.

### 2.4 Merchant Accounts
Merchants may register through the Merchant Platform. Unless required by law, Actalink does not require identity verification for standard merchant accounts. Merchants remain responsible for complying with all applicable laws, taxes and licensing requirements. Actalink may request additional information or suspend access where reasonably necessary for security, legal compliance or platform integrity.

### 2.5 Enterprise Accounts
Enterprise customers may receive APIs, dashboards and developer tools. You are responsible for protecting API credentials, securing integrations, managing user access and all activity performed through your account.

### 2.6 Bexo Accounts
Bexo users may sign in using supported authentication providers. Bexo is a self-custody wallet application. Private keys remain under the control of the user or the embedded wallet provider. Actalink does not control or custody users' private keys or digital assets.

### 2.7 Account Security
You are responsible for keeping your account, authentication methods, wallets and devices secure. Notify us promptly of any unauthorised access or security incident. Actalink is not responsible for losses resulting from inadequate account or wallet security.

### 2.8 Suspension and Refusal of Access
Actalink may suspend, restrict or terminate access where reasonably necessary to protect the Services or other users; investigate fraud, abuse or unlawful activity; comply with applicable law or court orders; or enforce these Terms. Where practicable, we will provide notice unless prohibited by law or security requirements.`,
    },
    {
      heading: "3. Actalink Services",
      body: `### 3.1 Overview
Actalink provides software that enables businesses, developers and consumers to interact with supported blockchain networks and digital assets. Actalink provides software only and, unless expressly stated, does not receive or hold customer funds, custody digital assets, control private keys, provide banking or exchange services, process fiat payments, guarantee settlement, or act as an escrow or trustee.

### 3.2 Products Covered
These Terms apply to all current and future Actalink products, including acta.link, app.acta.link, checkout.acta.link, docs.acta.link, app.bexowallet.com, and any related APIs, SDKs, mobile apps, browser extensions, dashboards, checkout pages, developer tools and future services.

### Merchant Platform

### 3.3 Merchant Accounts
The Merchant Platform enables merchants to configure wallet addresses, supported networks and assets, generate payment links and invoices, manage recurring payments, access reporting and export transaction data. Merchants are responsible for the accuracy of their wallet addresses and all payment instructions.

### 3.4 Payment Links
Merchants may create payment links containing payment details, supported assets, network information and order references. Payments are completed only after confirmation on the applicable blockchain.

### 3.5 Subscription Payments
Where available, recurring payments operate using blockchain permission technology and are authorised by users through their own wallets. Actalink cannot initiate transactions or guarantee execution, which depends on wallet balances, network conditions and user permissions.

### 3.6 Checkout Services
Hosted checkout pages allow customers to connect supported wallets, review payment details and authorise blockchain transactions. Users are responsible for verifying transaction details before approval.

### 3.7 Merchant Dashboard
The Merchant Dashboard provides payment history, transaction status and reporting information for convenience only. The relevant public blockchain remains the authoritative transaction record.

### Stripe Integration

### 3.8 Optional Stripe Services
Merchants may connect their own Stripe account for card payments. Stripe processes payments, receives fiat funds and performs any required compliance checks under its own terms. Actalink does not receive or custody fiat funds and may display Stripe payment data for reporting purposes only.

### Enterprise Platform

### 3.9 Enterprise Services
Enterprise Services may include APIs, webhooks, reporting, wallet management, multi-chain support, gas abstraction and developer tools. Features may vary by subscription.

### 3.10 APIs
API access is provided under a limited, revocable licence. Customers are responsible for protecting API credentials and securing their integrations. Actalink may suspend or regenerate credentials where necessary.

### 3.11 Rate Limits
Actalink may apply or modify reasonable API, transaction and usage limits to protect the security, stability and operation of the Services.

### 3.12 Developer Documentation
Documentation, examples and sample code are provided "as is". Developers are responsible for testing integrations before production use.

### Bexo Application

### 3.13 Self-Custody Wallet
Bexo is a self-custody wallet application. Users authenticate using supported identity providers, and private keys remain under the control of the user or the embedded wallet provider. Actalink does not control or custody private keys or digital assets.

### 3.14 Supported Assets
Only supported assets, networks and token standards displayed in the application should be used. Unsupported transfers may be permanently lost and cannot be recovered by Actalink.

### 3.15 Transfers
Users may send supported digital assets through available transfer features. All transactions require blockchain confirmation, and users are responsible for verifying recipient addresses.

### 3.16 Gas Abstraction
Where available, supported stablecoins may be used to pay network fees. Availability depends on third-party infrastructure and blockchain compatibility.

### 3.17 Third-Party Fiat Services
Fiat on-ramp and off-ramp services are provided by independent third parties responsible for payment processing, identity verification and regulatory compliance. Their services are governed by their own terms.

### 3.18 Future Features
Actalink may introduce new products, supported networks, assets or features. Unless separate terms apply, all new Services are governed by these Terms.`,
    },
    {
      heading: "4. Self-Custody, Blockchain Networks and Digital Asset Risks",
      body: `### 4.1 Self-Custody
Actalink provides software only. You retain control of your wallets, private keys and digital assets. You are responsible for securing your wallets, recovery phrases, devices and authentication credentials. Loss of these may result in permanent loss of assets, and Actalink cannot restore access.

### 4.2 Blockchain Transactions
Blockchain transactions are processed by independent networks and are generally irreversible. Actalink cannot cancel, reverse or recover transactions, or guarantee confirmation times. Always verify transaction details before authorising payment.

### 4.3 Wallet Addresses
You are responsible for verifying wallet addresses, blockchain networks and supported assets. Transactions sent to incorrect or unsupported destinations may be permanently lost. Actalink is not responsible for such errors.

### 4.4 Digital Asset Risks
Digital assets involve risks, including price volatility, regulatory changes, software vulnerabilities, network failures and cybersecurity incidents. You assume all risks associated with using digital assets.

### 4.5 Network Availability
Actalink does not control blockchain networks and cannot guarantee availability, confirmation times, fees, compatibility or continued network support.

### 4.6 Smart Contracts
Some Services rely on smart contracts, which may contain vulnerabilities or be affected by protocol changes. You acknowledge and accept these risks.

### 4.7 Third-Party Infrastructure
The Services rely on third-party providers, including wallet, blockchain, API and cloud infrastructure providers. Actalink is not responsible for their services or failures.

### 4.8 User Responsibility
You are responsible for securing your wallets, reviewing transactions, complying with applicable laws and taxes, and using the Services at your own risk.`,
    },
    {
      heading: "5. Merchant Accounts",
      body: `### 5.1 Merchant Services
The Merchant Platform enables merchants to accept supported digital asset payments, configure wallets, create payment links and invoices, manage subscriptions, access reporting, integrate APIs and use other available features. Actalink may modify or discontinue features at any time.

### 5.2 Merchant Responsibility
Merchants are responsible for accurate account information, wallet configuration, legal compliance, taxes, licences and their goods or services. Actalink does not verify merchant activities or products.

### 5.3 Wallet Configuration
Payments are sent directly to the wallet address configured by the merchant. Merchants are responsible for wallet accuracy and testing. Actalink cannot recover payments sent to incorrect addresses.

### 5.4 Supported Assets and Networks
Only supported assets and blockchain networks displayed in the Merchant Platform may be used. Unsupported transactions may be permanently lost and cannot be recovered by Actalink.

### 5.5 Payment Links
Merchants may create payment links containing transaction details. Merchants are responsible for the accuracy of all information included.

### 5.6 Subscription Payments
Where supported, recurring payments require customer authorisation and remain subject to wallet balances and blockchain availability. Actalink cannot initiate recurring payments without user approval.

### 5.7 Invoices
Invoices are informational tools only. Actalink does not guarantee payment, collect debts or become a party to transactions between merchants and customers.

### 5.8 Merchant Dashboard
The Merchant Dashboard provides reporting for convenience only. The public blockchain remains the authoritative transaction record.

### 5.9 Merchant Communications
Merchants are solely responsible for customer communications, support, pricing, refunds, disputes and legal disclosures.

### 5.10 Merchant Fees
Unless otherwise agreed, standard platform fees are:
- Payment Links — 0.20%
- Checkout — 0.20%
- Invoices — 0.20%
- Subscription Payments — 0.30%
- Crypto POS — 0.20%

Applicable blockchain network fees are additional. Actalink may update pricing with reasonable notice.

### 5.11 Automatic Fee Collection
Where supported, you authorise Actalink to automatically deduct applicable platform fees before settlement.

### 5.12 Taxes
Merchants are solely responsible for calculating, collecting, reporting and paying applicable taxes.

### 5.13 Refunds
Refunds are the merchant's responsibility. Merchants are responsible for verifying wallet addresses, refund amounts and applicable blockchain fees before processing refunds.

### 5.14 Merchant Conduct
Merchants must not use the Services for unlawful, fraudulent or prohibited activities, including sanctions evasion, money laundering, terrorist financing or illegal products and services. Actalink may suspend or terminate accounts that violate these Terms.`,
    },
    {
      heading: "6. Checkout and Payment Processing",
      body: `### 6.1 Hosted Checkout
Actalink provides hosted checkout pages that allow customers to connect supported wallets, review payment details and authorise blockchain payments to merchants.

### 6.2 Customer Wallets
Customers authorise payments using their own wallets. Actalink does not control wallets, hold private keys, sign transactions or modify payment instructions.

### 6.3 Payment Completion
A payment is completed only after customer authorisation, successful submission to the blockchain and the required network confirmations. Pending, failed or reverted transactions are not completed payments.

### 6.4 Irreversible Transactions
Blockchain transactions are generally irreversible. Once confirmed, they cannot usually be cancelled or reversed. Users should verify all payment details before authorising a transaction.

### 6.5 Customer Responsibility
Customers are responsible for selecting the correct wallet, network, digital asset, payment amount and ensuring sufficient funds and network fees. Actalink is not responsible for user errors.

### 6.6 Transaction Failures
Transactions may fail due to insufficient funds, gas fees, network congestion, wallet issues, unsupported assets or other factors outside Actalink's control. Actalink does not guarantee successful transaction execution.

### 6.7 Customer Information
Checkout pages may collect information such as email addresses, order references and other merchant-defined fields. Personal information is processed in accordance with the Privacy Policy, while merchants remain responsible for their own legal compliance.

### 6.8 Merchant Settlement
Blockchain payments settle directly to the merchant's configured wallet. Actalink does not receive or hold customer digital assets. Applicable platform fees may be deducted before settlement.

### 6.9 Stripe Card Payments
Where enabled, card payments are processed entirely by Stripe. Actalink does not receive card funds, store payment card details, act as the merchant of record or provide acquiring services. Stripe's terms apply.

### 6.10 Payment Disputes
Disputes regarding goods, services, refunds, subscriptions or pricing must be resolved directly between the merchant and customer. Actalink is not a party to those transactions.

### 6.11 Service Availability
Actalink uses reasonable efforts to keep checkout services available but does not guarantee uninterrupted operation. Availability may be affected by maintenance, blockchain networks, third-party providers or events beyond our control.

### 6.12 Records
Transaction records shown in the Services are for convenience only. The applicable public blockchain is the authoritative record of all blockchain transactions.`,
    },
    {
      heading: "7. Enterprise Platform, APIs and Developer Services",
      body: `### 7.1 Enterprise Services
Actalink provides enterprise software and APIs for integrating blockchain payment functionality. Enterprise Services may include APIs, hosted checkout, webhooks, reporting, multi-chain support, developer tools and other commercial features. Access may require onboarding or a subscription.

### 7.2 Enterprise Accounts
Enterprise customers are responsible for maintaining accurate account information, securing access credentials and all activity performed through their accounts.

### 7.3 API Licence
Subject to these Terms and applicable fees, Actalink grants a limited, non-exclusive, revocable licence to use the APIs for lawful integration with your applications. All intellectual property remains owned by Actalink or its licensors.

### 7.4 API Credentials
You are responsible for keeping API credentials secure and promptly rotating or reporting compromised credentials.

### 7.5 Acceptable API Use
You must not misuse the APIs, interfere with the Services, bypass security, introduce malicious code or use the APIs to create unauthorised competing services.

### 7.6 Rate Limits and Fair Use
Actalink may apply or modify reasonable usage limits to protect the security, stability and performance of the Services. You must not attempt to bypass them.

### 7.7 Sandbox Environment
Sandbox environments are provided for testing only, may be reset or removed at any time and must not be used for production.

### 7.8 Webhooks
Where available, Enterprise customers are responsible for securing webhook endpoints and handling deliveries. Webhook delivery is not guaranteed.

### 7.9 Documentation
Documentation and sample code are provided "as is". You are responsible for testing integrations before production.

### 7.10 Third-Party Integrations
The Services may integrate with third-party providers. Their services are governed by their own terms, and Actalink is not responsible for their availability or performance.

### 7.11 Enterprise Pricing
Enterprise fees may include onboarding, subscriptions, transaction fees, usage charges and blockchain network fees. Unless otherwise agreed, transaction fees are generally 0.20%.

### 7.12 Suspension of Enterprise Services
Actalink may suspend Enterprise Services where reasonably necessary for security, legal compliance, maintenance or enforcement of these Terms.

### 7.13 Service Levels
Unless agreed separately in writing, Actalink does not provide service level guarantees or credits.`,
    },
    {
      heading: "8. Bexo Consumer Application",
      body: `### 8.1 Overview
Bexo is a self-custody wallet application. Actalink provides software only and does not custody or control users' digital assets.

### 8.2 Account Creation
Users may create accounts using supported authentication providers. You are responsible for securing your account and devices.

### 8.3 Wallet Architecture
Depending on the implementation, Bexo may provide EOAs, Smart Accounts or both. Private keys remain under the control of the user or the embedded wallet provider. Actalink does not store or control them.

### 8.4 Self-Custody
You are solely responsible for your digital assets, wallet credentials and backups. Loss of wallet access may result in permanent loss of assets, which Actalink cannot recover.

### 8.5 Supported Assets
Only supported assets, networks and token standards displayed in the application should be used. Unsupported transfers may be permanently lost.

### 8.6 Transfers
Users may send supported digital assets using available transfer features. You are responsible for verifying recipient addresses and transaction details before authorising transfers.

### 8.7 Transaction Fees
Unless otherwise displayed:
- Non-Ethereum Networks — USD 0.02 per recipient
- Ethereum — USD 0.25 per recipient
- Batch Transfers — additional 0.20% where applicable

Blockchain network fees may also apply. Fees may change with reasonable notice.

### 8.8 Gas Abstraction
Where supported, network fees may be paid using supported stablecoins. Availability depends on blockchain compatibility and third-party infrastructure.

### 8.9 Deposit Balances
Digital assets remain under your control. Actalink does not hold customer deposits or operate custodial accounts.

### 8.10 Allowance Permissions
Users may grant blockchain allowance permissions to supported wallets. You remain responsible for reviewing, managing and revoking those permissions.

### 8.11 Swaps and Bridges
Swaps and bridges may be provided by third parties. Actalink does not execute, custody or guarantee these services, which remain subject to the provider's own terms.

### 8.12 Fiat On-Ramp and Off-Ramp
Fiat services are provided by independent third parties responsible for payment processing, identity verification and regulatory compliance. Actalink does not receive or process fiat currency.

### 8.13 Transaction History
Transaction history is provided for convenience only. The applicable public blockchain remains the authoritative record.

### 8.14 Software Updates
Actalink may release updates to improve security, functionality and compatibility. Some features may require the latest version.

### 8.15 Beta Features
Beta features are experimental, may change or be discontinued at any time, and are provided without warranties unless required by law.

### 8.16 User Responsibility
You are responsible for securing your wallets and devices, verifying transactions, complying with applicable laws and using Bexo at your own risk.`,
    },
    {
      heading: "9. Fees, Billing, Settlement and Taxes",
      body: `### 9.1 General
Some Services require payment of fees, which may vary by product, subscription, transaction volume, enterprise agreement or other commercial terms. Current pricing is available within the applicable Service or otherwise communicated by Actalink.

### 9.2 Merchant Platform Fees
Unless otherwise agreed:
- Payment Links — 0.20%
- Commerce Checkout — 0.20%
- Invoices — 0.20%
- Crypto POS — 0.20%
- Subscription Payments — 0.30%

Blockchain network fees, taxes and third-party charges are additional.

### 9.3 Enterprise Fees
Enterprise customers may pay onboarding, subscription, transaction, API, usage or other agreed fees. Unless otherwise agreed, Enterprise transaction fees are generally 0.20%.

### 9.4 Bexo Fees
Unless otherwise displayed:
- Non-Ethereum — USD 0.02 per recipient
- Ethereum — USD 0.25 per recipient
- Batch Transfers — additional 0.20% where applicable

Blockchain network fees may also apply.

### 9.5 Blockchain Network Fees
Gas fees are determined by the blockchain network and are outside Actalink's control. Where supported, gas fees may be paid using supported stablecoins. Availability is not guaranteed.

### 9.6 Automatic Fee Collection
Where supported, you authorise Actalink to automatically deduct applicable platform fees during transaction processing or settlement.

### 9.7 Third-Party Fees
You may incur fees charged by blockchain networks, wallet providers, payment processors or other third parties. Actalink is not responsible for those fees.

### 9.8 Pricing Changes
Actalink may update pricing with reasonable notice through the Services, email or website. Continued use of the Services constitutes acceptance of the updated pricing.

### 9.9 Subscription Billing
Subscription fees are charged according to your plan or agreement. Failure to pay may result in suspension or termination of affected Services.

### 9.10 Failed Payments
If fee collection fails, Actalink may retry payment, suspend Services or restrict access until payment is received.

### 9.11 Taxes
You are solely responsible for complying with applicable tax laws. Actalink does not provide tax advice.

### 9.12 Withholding Taxes
Where required by law, payments to Actalink shall be made free of withholding taxes unless prohibited by applicable law.

### 9.13 Refunds of Fees
Unless required by law or agreed by Actalink, fees are non-refundable and completed blockchain transactions cannot be reversed.

### 9.14 Promotional Pricing
Actalink may offer promotional pricing, discounts or free trials, which may be modified or withdrawn at any time.`,
    },
    {
      heading: "10. Third-Party Services",
      body: `### 10.1 Third-Party Providers
The Services may integrate with independent third-party providers, including wallet, payment, blockchain, identity, analytics and cloud service providers.

### 10.2 No Control
Actalink does not control third-party services and is not responsible for their availability, security, pricing, functionality or performance.

### 10.3 Third-Party Terms
Your use of third-party services is governed by the applicable provider's own terms and privacy policies.

### 10.4 Embedded Wallet Providers
Authentication and embedded wallet services may be provided by independent providers. Actalink is not responsible for their services, outages or account recovery processes.

### 10.5 Stripe
Where enabled, Stripe processes payment cards, receives merchant funds and performs applicable compliance checks. Actalink does not receive or process card payments and may display Stripe payment data for reporting purposes only.

### 10.6 Fiat Service Providers
Fiat on-ramp and off-ramp services are provided by independent third parties responsible for payment processing, identity verification and regulatory compliance. Actalink does not provide fiat payment services or hold fiat funds.

### 10.7 Swap and Bridge Providers
Swaps and bridges may be provided by third parties. Actalink does not execute, custody or guarantee these services, which remain subject to the provider's own terms.

### 10.8 Blockchain Networks
The Services interact with public blockchain networks outside Actalink's control. Actalink is not responsible for network delays, outages, forks, upgrades or validator actions.

### 10.9 External Websites
Links to third-party websites are provided for convenience only. Actalink does not endorse or accept responsibility for their content or services.

### 10.10 Service Availability
Third-party integrations may be modified, suspended or discontinued at any time. Actalink is not liable for resulting interruptions or losses.

### 10.11 Data Sharing
Where necessary to provide the Services, Actalink may share limited information with third-party providers in accordance with the Privacy Policy. Actalink does not sell personal data.

### 10.12 No Endorsement
References to third-party products or services do not constitute an endorsement. You are responsible for evaluating any third-party service before using it.`,
    },
    {
      heading: "11. User Responsibilities and Acceptable Use",
      body: `### 11.1 General Responsibilities
You must use the Services lawfully and are responsible for your account, wallets, credentials, devices, transactions, submitted information and compliance with applicable laws.

### 11.2 Compliance with Laws
You must comply with all applicable laws, including those relating to digital assets, sanctions, AML, consumer protection, taxation, intellectual property and data protection. Actalink does not provide legal or regulatory advice.

### 11.3 Accurate Information
You must provide and maintain accurate account information. Actalink may suspend access where inaccurate information affects the lawful or secure operation of the Services.

### 11.4 Wallet Security
You are responsible for securing your wallets, private keys, recovery phrases and authentication credentials. Actalink cannot recover lost wallet access or digital assets.

### 11.5 Account Security
You must protect your account credentials, use available security features and promptly report unauthorised access.

### 11.6 Merchant Responsibilities
Merchants are responsible for their business information, wallet configuration, legal compliance, customer obligations and all goods or services offered through the Merchant Platform.

### 11.7 Enterprise Responsibilities
Enterprise customers are responsible for securing API credentials, protecting systems, testing integrations and all activity performed using their accounts.

### 11.8 Prohibited Activities
You must not use the Services for unlawful, fraudulent or abusive purposes, including sanctions evasion, money laundering, malware, phishing, security attacks, infringement of intellectual property or other illegal activities.

### 11.9 Prohibited Commercial Activities
Unless authorised by Actalink, you must not resell, sublicense, white-label or operate competing services using the Services.

### 11.10 Technical Restrictions
You must not reverse engineer, bypass security, scrape excessive data, interfere with the Services or access systems without authorisation.

### 11.11 Automated Access
Automated access is permitted only through approved APIs. You must not use bots or scripts to overload the Services, bypass limits or harvest data.

### 11.12 Sanctions and Restricted Jurisdictions
You confirm that you are not subject to sanctions and will not use the Services in violation of applicable sanctions laws. Actalink may suspend access to comply with legal obligations.

### 11.13 Monitoring
Actalink may monitor use of the Services for security, fraud prevention and compliance in accordance with the Privacy Policy.

### 11.14 Suspension
Actalink may suspend or restrict access to protect the Services, users or comply with applicable law.

### 11.15 Reporting Misuse
Suspected security issues or misuse should be reported to hello@acta.link.`,
    },
    {
      heading: "12. Intellectual Property",
      body: `### 12.1 Ownership
The Services and all related software, APIs, documentation, branding and technology are owned by or licensed to Actalink. All rights are reserved.

### 12.2 Licence to Use the Services
Actalink grants you a limited, revocable, non-exclusive, non-transferable licence to use the Services in accordance with these Terms.

### 12.3 Restrictions
You must not copy, modify, distribute, sell, sublicense, reverse engineer or create derivative works from the Services except as permitted by law or these Terms.

### 12.4 APIs and Documentation
APIs and documentation may only be used to integrate with the Services and for authorised internal development.

### 12.5 Open Source Software
Open source components remain subject to their respective licences, which prevail where required.

### 12.6 Trademarks
Actalink, Bexo and related branding are the property of Actalink or its licensors and may not be used without permission.

### 12.7 Customer Data
You retain ownership of your data. You grant Actalink a limited licence to use it to provide, improve and secure the Services, comply with law and enforce these Terms.

### 12.8 Feedback
Feedback may be used by Actalink without restriction or compensation.

### 12.9 Publicity
Unless agreed otherwise, Actalink may identify Enterprise customers and merchants as customers using their name and logo. You may request to opt out.

### 12.10 Copyright Infringement
Claims of copyright infringement should be sent to hello@acta.link with sufficient supporting information.

### 12.11 Reservation of Rights
Except for the limited licence granted under these Terms, all intellectual property rights remain with Actalink or its licensors.

### 12.12 Survival
This Section survives termination to the extent necessary to protect Actalink's rights.`,
    },
    {
      heading: "13. Privacy and Data Protection",
      body: `### 13.1 Privacy
Your use of the Services is governed by the Privacy Policy, which forms part of these Terms.

### 13.2 Data Controller
Actalink generally acts as the data controller unless processing data solely on behalf of merchants or Enterprise customers, in which case it acts as a processor where applicable.

### 13.3 Information We Process
Actalink may process account, authentication, transaction, wallet, technical, API, support and other information necessary to provide the Services.

### 13.4 Public Blockchain Data
Blockchain transactions are public and generally cannot be modified or deleted. Actalink is not responsible for the operation or privacy of public blockchains.

### 13.5 Merchant and Enterprise Data
Merchants and Enterprise customers are responsible for ensuring they have a lawful basis to collect and provide personal data through the Services.

### 13.6 Security Measures
Actalink uses reasonable technical and organisational measures to protect personal information but cannot guarantee absolute security.

### 13.7 Data Retention
Information is retained only as long as necessary to provide the Services, comply with law and protect legitimate business interests.

### 13.8 International Transfers
Personal information may be processed internationally using appropriate safeguards where required by law.

### 13.9 User Rights
Subject to applicable law, you may request access, correction, deletion, restriction or portability of your personal information.

### 13.10 Privacy Policy
Where there is any inconsistency, the Privacy Policy prevails for privacy matters.`,
    },
    {
      heading: "14. Electronic Communications",
      body: `### 14.1 Electronic Communications
You consent to receive account, billing, security, legal and service communications electronically.

### 14.2 Communication Methods
Actalink may communicate through email, applications, dashboards, websites, APIs or other electronic channels. You are responsible for keeping your contact information current.

### 14.3 Account Notices
You are responsible for reviewing notices sent through the Services.

### 14.4 Security Notices
Actalink may send mandatory security or legal notices that cannot be opted out of.

### 14.5 Marketing Communications
Where permitted by law, you may receive marketing communications and may opt out at any time.

### 14.6 Electronic Records
You are responsible for maintaining your own records for legal, accounting and tax purposes.

### 14.7 Contact Information
You must keep your contact information up to date.`,
    },
    {
      heading: "15. Service Availability, Maintenance and Changes",
      body: `### 15.1 Availability
The Services are provided on an "as available" basis. Actalink does not guarantee uninterrupted availability.

### 15.2 Maintenance
Actalink may perform scheduled or emergency maintenance, with advance notice where reasonably practicable.

### 15.3 Service Changes
Actalink may modify, update or discontinue any Service, feature, supported asset, blockchain network or API at any time.

### 15.4 Supported Assets and Networks
Support for blockchain networks, digital assets and third-party integrations may change based on legal, security or operational considerations.

### 15.5 Beta Features
Beta or preview features are experimental, may change or be discontinued at any time and are provided without warranties.

### 15.6 Service Interruptions
Service interruptions may occur due to maintenance, blockchain events, third-party failures or other events beyond Actalink's control.

### 15.7 Backups
You are responsible for maintaining backups of important information.

### 15.8 Compatibility
Actalink does not guarantee compatibility with all wallets, devices, operating systems, browsers or third-party software.

### 15.9 Future Products
Unless separate terms apply, future products and features are governed by these Terms.`,
    },
    {
      heading: "16. Account Suspension, Closure and Termination",
      body: `### 16.1 Suspension
Actalink may suspend, restrict or disable access to the Services where reasonably necessary to protect the security of the Services, prevent fraud, abuse or unlawful activity, investigate suspicious activity, comply with legal, regulatory or sanctions obligations, protect users, Merchants, Enterprise Customers or third parties, address security incidents or technical issues, or enforce these Terms. Where reasonably possible, Actalink will provide notice before suspension. Actalink may suspend access immediately where required for security, legal or regulatory reasons.

### 16.2 Account Closure by Users
Users may close their account at any time by contacting Actalink or using available account settings. Before closing an account, users should complete any pending transactions, export required information, ensure continued access to their Wallet, and securely store any Private Keys or recovery credentials. Account closure does not reverse blockchain transactions or affect ownership of Digital Assets held in a Self-Custody Wallet.

### 16.3 Termination by Actalink
Actalink may terminate or restrict access where these Terms are materially breached; the Services are used unlawfully; the account creates security or compliance risks; required information is not provided; continued operation is restricted by law or Third-Party Services; or Actalink discontinues the relevant Service.

### 16.4 Effect of Termination
Upon termination, access to the Services may end, API credentials may be disabled, outstanding fees remain payable, and rights granted under these Terms end. Termination does not transfer Digital Assets to Actalink, give Actalink control over Self-Custody Wallets, or change blockchain records.`,
    },
    {
      heading: "17. Disclaimers",
      body: `### 17.1 Software Infrastructure Only
Actalink provides software infrastructure that enables blockchain payments, Wallet functionality and related services. Actalink does not custody Digital Assets, hold Private Keys, operate as a bank, provide investment advice, guarantee Digital Asset value, or guarantee blockchain transaction confirmation.

### 17.2 Blockchain and Digital Asset Risks
Users acknowledge that blockchain technology involves risks including transaction failures, network congestion, smart contract risks, blockchain protocol changes, loss of Wallet credentials, Digital Asset price volatility, and regulatory changes. Users are responsible for evaluating these risks before using the Services.

### 17.3 Self-Custody Wallet Disclaimer
Bexo is a Self-Custody Wallet. Actalink does not control user Wallets, store user Private Keys, approve transactions on behalf of users, or recover lost Wallet credentials. Users are solely responsible for protecting Wallet access information.

### 17.4 Third-Party Services
The Services may rely on Third-Party Services including blockchain networks, Wallet infrastructure providers, payment providers, and authentication providers. Actalink does not control and is not responsible for failures caused by Third-Party Services.`,
    },
    {
      heading: "18. Limitation of Liability",
      body: `### 18.1 Excluded Losses
To the maximum extent permitted by law, Actalink is not liable for indirect losses, loss of profits, loss of business, loss of opportunity, loss of reputation, Digital Asset price movements, or blockchain-related losses.

### 18.2 User Responsibility
Actalink is not responsible for losses caused by incorrect Wallet addresses, lost Private Keys, compromised accounts, unsupported assets or networks, user mistakes, or blockchain network failures.

### 18.3 Liability Cap
Subject to applicable law, Actalink's total liability arising from these Terms will not exceed the fees paid by the user to Actalink during the twelve months before the event giving rise to the claim. Nothing limits liability that cannot legally be excluded.`,
    },
    {
      heading: "19. Indemnification",
      body: `### 19.1 Merchant and Enterprise Customers
Merchants and Enterprise Customers agree to indemnify Actalink against claims arising from unlawful use of the Services, their products or services, customer disputes, breach of law, misuse of APIs, or infringement of third-party rights.

### 19.2 User Misconduct
Users are responsible for losses caused by fraud, intentional misuse, unlawful activity, or deliberate breach of these Terms.`,
    },
    {
      heading: "20. Compliance with Laws and Sanctions",
      body: `### 20.1 Legal Compliance
Users must comply with all applicable laws relating to payments, Digital Assets, taxation, consumer protection, sanctions, and financial crime prevention.

### 20.2 Restricted Use
Users must not use the Services to violate sanctions, facilitate fraud, conduct illegal activities, or conceal unlawful transactions.

### 20.3 Monitoring
Actalink may review activity, request additional information, restrict access, or report suspicious activity where legally required.`,
    },
    {
      heading: "21. Governing Law and Dispute Resolution",
      body: `### 21.1 Governing Law
These Terms are governed by the laws of England and Wales.

### 21.2 Informal Resolution
Users should first contact Actalink to attempt to resolve disputes. Contact: hello@acta.link.

### 21.3 Courts
Business disputes shall be handled by courts of England and Wales. Consumers may retain any mandatory rights available under their local consumer protection laws.`,
    },
    {
      heading: "22. General Terms",
      body: `### 22.1 Entire Agreement
These Terms, together with the Privacy Policy and any additional product terms, form the complete agreement between Actalink and the user.

### 22.2 Changes
Actalink may update these Terms to reflect product changes, legal requirements, security improvements, or business changes. Material changes will be communicated where required.

### 22.3 Assignment
Actalink may transfer these Terms as part of a merger, acquisition, restructuring, or sale of business. Users may not transfer their rights without Actalink's consent.

### 22.4 Force Majeure
Actalink is not responsible for failures caused by events outside reasonable control, including blockchain failures, internet outages, cyberattacks, regulatory actions, or Third-Party Service failures.

### 22.5 Severability
If any provision is unenforceable, the remaining provisions remain effective.`,
    },
    {
      heading: "23. Future Products and Updates",
      body: `These Terms apply to current and future Actalink products unless separate terms apply. Future products may include payment infrastructure, Wallet features, APIs, developer tools, Merchant services, and Enterprise solutions. Additional terms may apply to specific products.`,
    },
    {
      heading: "24. Contact Information",
      body: `${COMPANY.name}
Company Number: ${COMPANY.number}
Registered Office: ${COMPANY.address}
Website: https://acta.link
Email: hello@acta.link

Users may contact Actalink regarding account issues, privacy requests, complaints, security concerns, and legal matters.`,
    },
    {
      heading: "25. Definitions",
      body: `- "Actalink" means Actalink Limited.
- "Bexo" means Actalink's Self-Custody Wallet application.
- "Blockchain Network" means a public blockchain supported by the Services.
- "Digital Asset" means cryptocurrency, stablecoins or blockchain-based assets.
- "Merchant" means a business accepting payments through Actalink Services.
- "Enterprise Customer" means an organisation using Actalink APIs or infrastructure.
- "Private Key" means cryptographic information controlling access to a Wallet.
- "Self-Custody" means a Wallet model where the user controls access credentials rather than Actalink.
- "Services" means Actalink websites, applications, APIs, infrastructure and related products.
- "Third-Party Service" means external providers integrated with the Services.
- "User" means any person or organisation using the Services.
- "Wallet" means a blockchain wallet used to store, receive or transfer Digital Assets.`,
    },
  ],
};

export const PRIVACY = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  updated: "Effective 6 August 2026",
  intro: `${COMPANY.name} ("Actalink", "we", "our" or "us") respects your privacy and is committed to protecting the personal information we process when you use our products and services.`,
  sections: [
    {
      heading: "1. Introduction",
      body: `This Privacy Policy explains how Actalink collects, uses, stores, shares and protects personal information when you access or use:
- https://acta.link
- https://app.acta.link
- https://checkout.acta.link
- https://docs.acta.link
- https://app.bexowallet.com

and any related websites, applications, APIs, developer tools, merchant platforms, enterprise platforms, wallet applications, and future products and services operated by Actalink.

This Privacy Policy applies together with the Actalink Terms of Service.`,
    },
    {
      heading: "2. About Actalink",
      body: `${COMPANY.name} is a UK-based software company providing blockchain payment infrastructure and self-custody digital asset applications.

Company Number: ${COMPANY.number}
Registered Office: ${COMPANY.address}
Contact: hello@acta.link

Actalink provides software infrastructure. Actalink is not a bank, a payment institution, a custodian, a cryptoasset exchange, a financial adviser, a broker, or a holder of customer funds. Actalink does not control user digital assets, does not store private keys, and does not have access to user-controlled blockchain wallets.`,
    },
    {
      heading: "3. Data Controller Information",
      body: `### 3.1 Controller
For personal information processed directly by Actalink, Actalink Limited acts as the data controller under applicable data protection laws, including the UK General Data Protection Regulation ("UK GDPR"), the Data Protection Act 2018, and where applicable, the EU General Data Protection Regulation ("EU GDPR"). This means Actalink determines why and how personal information is processed.

### 3.2 Merchant and Enterprise Customers
Where merchants or enterprise customers use Actalink infrastructure to process information relating to their own customers, those customers may act as the controller of that information. Examples include a merchant collecting customer email addresses during checkout, or an enterprise platform submitting customer payment information through APIs.

In these situations, Actalink may process information on behalf of the merchant or enterprise customer as a service provider or processor. Merchants and enterprise customers remain responsible for ensuring they have appropriate legal grounds for collecting and sharing personal information with Actalink.`,
    },
    {
      heading: "4. Information We Collect",
      body: `The information we collect depends on how you use Actalink products. We do not collect more information than reasonably necessary to operate, secure and improve our Services.`,
    },
    {
      heading: "5. Information from Account Creation",
      body: `### 5.1 Merchant Accounts
When merchants create an Actalink account, we may collect:
- Name
- Business name
- Email address
- Account credentials
- Login information
- Business information
- Account preferences
- Wallet addresses configured by the merchant
- Supported asset preferences
- Payment configuration information

Merchant accounts may be created using email authentication, Google login, or other supported authentication methods.

### 5.2 Enterprise Accounts
Enterprise customers may provide:
- Company information
- Authorised user details
- Business contact information
- Integration details
- API configuration information
- Billing information
- Technical information

We may also process information relating to authorised employees, developers and administrators who access enterprise services.

### 5.3 Bexo Accounts
Bexo is designed as a self-custody wallet application. When users create a Bexo account, we may process:
- Email address
- Authentication information
- Account identifiers
- Wallet identifiers
- Public wallet addresses
- Transaction metadata
- Application usage information

Bexo authentication and embedded wallet functionality are provided using third-party wallet infrastructure, including Privy. Actalink does not receive or control users' private keys.`,
    },
    {
      heading: "6. Blockchain and Wallet Information",
      body: `### 6.1 Public Blockchain Information
Because Actalink interacts with public blockchain networks, certain information may be publicly available, including:
- Wallet addresses
- Transaction hashes
- Transaction timestamps
- Blockchain network information
- Token transfer information
- Smart contract interaction data

Blockchain records are stored on decentralised networks and generally cannot be deleted or modified by Actalink.

### 6.2 Wallet Addresses
Wallet addresses may be considered personal information where they can reasonably be linked to an identifiable person. Actalink may process wallet addresses to provide payment functionality, display transaction history, enable transfers, provide reporting, maintain security, and prevent misuse.

### 6.3 Private Keys
Actalink does not store or control private keys for Bexo users or external wallets. Private keys remain controlled by the user, or the relevant embedded wallet provider, depending on the wallet architecture. Users are responsible for protecting wallet credentials and recovery information.`,
    },
    {
      heading: "7. Information Collected Through Payments",
      body: `When using Actalink payment infrastructure, we may process:
- Payment amounts
- Transaction status
- Blockchain transaction hashes
- Wallet addresses
- Timestamps
- Order references
- Merchant identifiers
- Customer email addresses where provided
- Payment metadata

Actalink processes this information to facilitate payment functionality, provide reporting, maintain transaction records, provide customer support, and detect abuse or fraudulent activity.`,
    },
    {
      heading: "8. Product-Specific Data Processing",
      body: `### 8.1 Merchant Platform
For merchants using app.acta.link, Actalink may process merchant account information, wallet configuration details, payment records, customer-provided checkout information, transaction history, reporting data, and API activity.

Purpose: provide merchant payment infrastructure; display payment reports; enable reconciliation; maintain platform security.

### 8.2 Checkout
For customers using checkout.acta.link, Actalink may process connected wallet information, selected blockchain network, selected asset, transaction information, email address where provided, and payment metadata.

Purpose: enable blockchain payment completion; communicate transaction status; provide payment confirmation; prevent misuse.

### 8.3 Enterprise Platform
For enterprise customers using Actalink APIs, we may process developer account information, API credentials, integration information, webhook configuration, transaction data, and technical logs.

Purpose: provide API functionality; maintain service reliability; provide technical support; secure infrastructure.

### 8.4 Bexo Wallet
For Bexo users, Actalink may process account information, wallet identifiers, transaction history, recipient information, blockchain activity information, and application usage data.

Purpose: provide wallet functionality; display transaction history; enable transfers; improve security; provide support.

Actalink does not hold user funds, manage wallet access, control user assets, or access private keys.`,
    },
    {
      heading: "9. How We Use Personal Information",
      body: `Actalink uses personal information for the following purposes:

### Providing Services
Including creating accounts, processing payments, operating applications, providing APIs, maintaining dashboards, and enabling wallet functionality.

### Security and Fraud Prevention
Including detecting suspicious activity, protecting accounts, preventing abuse, monitoring system security, and investigating security incidents.

### Service Improvement
Including analysing usage patterns, improving performance, developing new features, and fixing technical issues. Where possible, analytics information is aggregated or anonymised.

### Legal Compliance
Including responding to lawful requests, maintaining required records, enforcing agreements, and protecting legal rights.

### Communications
Including account notifications, security alerts, service updates, support responses, and product information where permitted.`,
    },
    {
      heading: "10. Legal Basis for Processing Personal Information",
      body: `Actalink processes personal information only where we have a lawful basis under applicable data protection laws. The legal basis depends on the product used, the type of information processed and the purpose of processing.

### 10.1 Performance of a Contract
We process personal information where necessary to provide the Services requested by you. Examples include creating and managing accounts, providing merchant payment infrastructure, processing enterprise API requests, enabling Bexo wallet functionality, displaying transaction information, and providing customer support.

### 10.2 Legitimate Interests
We may process personal information where necessary for our legitimate business interests, provided those interests are not overridden by your rights and interests. Examples include improving and securing our Services, preventing fraud and abuse, maintaining platform reliability, monitoring technical performance, developing new products, analysing aggregated usage patterns, and protecting our legal rights.

### 10.3 Legal Obligations
We may process information where necessary to comply with legal obligations. Examples include responding to lawful requests, maintaining business records, preventing fraud, complying with regulatory requirements, and enforcing contractual obligations.

### 10.4 Consent
Where required by law, Actalink may rely on consent for specific processing activities, such as certain marketing communications, optional cookies, and optional analytics technologies. You may withdraw consent at any time where processing is based on consent. Withdrawal of consent does not affect processing that occurred before withdrawal.`,
    },
    {
      heading: "11. Data Retention",
      body: `### 11.1 Retention Principles
Actalink retains personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy. Retention periods depend on the nature of the information, the purpose of processing, legal requirements, security requirements, and dispute resolution needs.

### 11.2 Account Information
Merchant, enterprise and Bexo account information is generally retained while the account remains active. When an account is closed, Actalink will delete or anonymise personal information where it is no longer required, retention is not required by law, and retention is not necessary for legitimate business purposes.

### 11.3 Transaction Records
Transaction records may be retained for purposes including accounting, security monitoring, fraud prevention, dispute resolution, service operation, and legal compliance.

### 11.4 Blockchain Data
Certain information cannot be deleted because it exists on public blockchain networks, including wallet addresses, transaction hashes, and blockchain transaction records. Actalink does not control blockchain networks and cannot remove or modify information recorded on decentralised public ledgers.

### 11.5 Legal Retention
Actalink may retain certain information longer where necessary to comply with legal obligations, establish, exercise or defend legal claims, investigate security incidents, or prevent fraud or misuse.`,
    },
    {
      heading: "12. Account Closure and Data Deletion",
      body: `### 12.1 Closing an Account
Users may request closure of their Actalink account through account settings where available, the applicable application, or by contacting Actalink at hello@acta.link.

### 12.2 Deletion Requests
After account closure, Actalink will review stored information and delete or anonymise personal information where legally permitted and where continued retention is not required. Deletion may include account profile information, application preferences, stored settings, and certain account-related records.

### 12.3 Information That Cannot Be Deleted
Some information may remain after account deletion where required or permitted, including blockchain records, transaction records required for legal compliance, security logs, fraud prevention records, accounting records, and records required to resolve disputes.

### 12.4 Bexo Wallet Closure
Closing a Bexo account does not transfer ownership or control of blockchain assets. Bexo is a self-custody wallet application. Actalink does not hold user assets, does not control user wallets, does not manage access to user wallets, and cannot recover private keys. Users remain responsible for ensuring they maintain access to their wallet where they wish to continue using their blockchain assets.

### 12.5 Wallet Portability
Depending on the embedded wallet technology and applicable features, users may be able to export or access wallet credentials and import their wallet into another compatible Web3 wallet. Bexo is designed to support user ownership and portability. Actalink does not prevent users from accessing their own blockchain assets through compatible wallet software.`,
    },
    {
      heading: "13. Third-Party Services and Data Sharing",
      body: `### 13.1 General
Actalink uses selected third-party providers to operate and improve the Services. We share information only where reasonably necessary to provide functionality, maintain security, comply with law or support operations. Actalink does not sell personal information.

### 13.2 Embedded Wallet and Authentication Providers
Bexo uses embedded wallet and authentication technology provided by third-party providers, including Privy. Such providers may process information necessary to authenticate users, provide wallet functionality, support embedded wallet technology, and maintain technical security. Privy operates independently and is governed by its own terms and privacy policies.

### 13.3 Blockchain Infrastructure Providers
Actalink may use blockchain infrastructure providers, including RPC providers, node infrastructure providers, and blockchain service providers. These providers may process technical information necessary to facilitate blockchain interactions.

### 13.4 Payment Providers
Where users access fiat payment services, those services may be provided by third-party providers. Those providers may perform KYC verification, AML checks, identity verification, and payment processing. Actalink does not hold fiat currency.

### 13.5 Stripe
Where merchants connect Stripe, Stripe processes card payment information, manages card payment processing, and receives card payments directly. Actalink does not receive card payment funds. Actalink may receive limited payment records from Stripe for reporting and reconciliation purposes.

### 13.6 Swap and Bridge Providers
Bexo may integrate third-party providers for swaps and bridging, including providers such as LI.FI. Those providers may process information necessary to execute blockchain transactions. Third-party providers operate under their own privacy policies and terms.`,
    },
    {
      heading: "14. Cookies and Analytics",
      body: `### 14.1 Cookies
Actalink websites may use cookies and similar technologies to operate websites, maintain security, remember preferences, understand website usage, and improve user experience.

### 14.2 Types of Cookies
Cookies may include:
- Essential Cookies — required for authentication, security, and website functionality.
- Analytics Cookies — used to understand website performance, user interactions, and feature usage.
- Preference Cookies — used to remember settings and user preferences.

### 14.3 Managing Cookies
Users may control cookies through browser settings. Disabling certain cookies may affect website functionality.`,
    },
    {
      heading: "15. International Data Transfers",
      body: `### 15.1 Global Infrastructure
Actalink operates using technology infrastructure that may involve processing information in multiple countries. Information may be transferred internationally where necessary to provide the Services.

### 15.2 Safeguards
Where required by applicable data protection laws, Actalink uses appropriate safeguards for international transfers, including contractual protections, approved transfer mechanisms, and supplier security commitments.`,
    },
    {
      heading: "16. Security",
      body: `### 16.1 Security Measures
Actalink implements reasonable technical and organisational measures designed to protect information, including access controls, authentication protections, encryption where appropriate, monitoring, security practices, and system protection measures.

### 16.2 No Absolute Security Guarantee
No digital service, blockchain network or internet transmission can be guaranteed to be completely secure. Users are responsible for protecting authentication credentials, securing devices, maintaining wallet security, and protecting recovery information.`,
    },
    {
      heading: "17. Your Data Protection Rights",
      body: `Subject to applicable law, you may have rights including:
- Access — request information about personal data held by Actalink.
- Correction — request correction of inaccurate information.
- Deletion — request deletion of personal information where applicable.
- Restriction — request limitation of processing in certain circumstances.
- Objection — object to certain processing activities.
- Portability — request certain personal information in a portable format where legally applicable.`,
    },
    {
      heading: "18. How to Exercise Your Rights",
      body: `To exercise your rights, contact:

${COMPANY.name}
Email: hello@acta.link

Please provide sufficient information for us to verify your identity and process your request. We may request additional information where necessary to protect account security.`,
    },
    {
      heading: "19. Children's Privacy",
      body: `The Services are not intended for individuals under 18 years of age. Actalink does not knowingly collect personal information from children. If you believe a child has provided personal information to Actalink, please contact us so we can review and take appropriate action.`,
    },
    {
      heading: "20. Changes to this Privacy Policy",
      body: `Actalink may update this Privacy Policy from time to time to reflect changes to our products, legal requirements, security improvements, and business operations. The latest version will always be available through our website. Where changes are material, we may provide additional notice.`,
    },
    {
      heading: "21. Contact Information",
      body: `For questions, privacy requests or concerns regarding this Privacy Policy:

${COMPANY.name}
Company Number: ${COMPANY.number}
Registered Office: ${COMPANY.address}
Email: hello@acta.link`,
    },
  ],
};
