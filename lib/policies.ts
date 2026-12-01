export type PolicyBlock = string | { list: { label?: string; text: string }[] }

export type Policy = {
  title: string
  description: string
  lastUpdated: string
  intro: PolicyBlock[]
  sections: { heading: string; blocks: PolicyBlock[] }[]
}

const COMPANY = "DR SATESSHS HAIR CLINIC & RESEARCH CENTER PRIVATE LIMITED"
const ADDRESS =
  "204 JVM Corner Stone, Hari Niwas Circle, Lal Bahadur Shastri Road, Thane, Maharashtra 400602, India"
const EMAIL = "info@hairdoc.in"
const PHONE = "+91 84311 17777"
const LAST_UPDATED = "7 November 2026"

export const privacyPolicy: Policy = {
  title: "Privacy Policy",
  description: "How HairDoc collects, uses, shares and protects your personal information.",
  lastUpdated: LAST_UPDATED,
  intro: [
    "HairDoc respects the privacy of people who enquire about, visit, or receive care at our clinics. This policy explains what personal data we collect, why we collect it, how it is shared and protected, and how you can exercise your privacy rights.",
    `The organisation responsible for your information is ${COMPANY}, registered at ${ADDRESS}. Privacy contact: ${EMAIL}.`,
  ],
  sections: [
    {
      heading: "1. Information We May Collect",
      blocks: [
        {
          list: [
            {
              label: "Enquiries and bookings",
              text: "Name, phone number, email (if provided), preferred branch, selected hair or scalp concern, callback and appointment preferences, and messages. Online enquiries are stored in our TeleCRM system. Detailed clinical information is collected mainly during in-clinic consultations.",
            },
            {
              label: "Clinical care",
              text: "Hair and scalp concerns, medical or medication history, examination findings, diagnosis, care recommendations, session and follow-up records, and clinical photographs or scans where appropriate. Scalp and hair photographs taken during treatment sessions are used to review progress and are stored in a clinic drive. Clinic consent is currently documented on paper.",
            },
            {
              label: "Billing and service records",
              text: "Consultation or treatment fees, invoices, transaction references, payment status, and support records. We do not request full card credentials or card security codes through standard enquiry forms.",
            },
            {
              label: "Technical information",
              text: "Security logs, browser or device information, and IP addresses needed to operate and secure the website. Cookies are covered in Section 6.",
            },
          ],
        },
      ],
    },
    {
      heading: "2. Purposes of Processing",
      blocks: [
        "We process information to reply to your requests, arrange and confirm consultations, provide clinical assessment and care, maintain patient records, coordinate follow-up, collect fees, issue invoices, manage complaints, secure our services, and comply with legal requirements. Optional promotional messages are separate and are sent only with your prior consent.",
      ],
    },
    {
      heading: "3. Information Notices and Consent",
      blocks: [
        "You may provide information through enquiry forms, phone calls, WhatsApp, email, intake forms, consultations, and payment interactions. Where we rely on consent, we ask for it clearly, and marketing consent is kept separate from enquiries or care.",
        `You can withdraw consent through the opt-out provided or by emailing ${EMAIL}. Withdrawal does not affect processing already carried out, and records we are legally required to keep may be retained.`,
        "For patients under 18, a parent or guardian is involved and their consent is sought as required by law.",
      ],
    },
    {
      heading: "4. Sharing and Service Providers",
      blocks: [
        {
          list: [
            { text: "Patient medical records and session photographs are kept for clinical care and are not sold or disclosed to unrelated third parties for their independent use." },
            { text: "Treating doctors access clinical records for care. Limited administrative access may be needed for enquiries, appointments, and billing." },
            { text: "Outside providers are not authorised to use clinical photographs for their own marketing." },
            { text: "TeleCRM, our clinic-controlled drive, and hosting, communication, and payment providers may process limited information on our behalf. For example, a payment provider receives only what is needed to process a transaction." },
            { text: "We do not sell patient information. Where an online consultation requires sending a scalp image to the consulting professional, this is done for the care you requested and with appropriate permission." },
            { text: "Information may be disclosed when required by law or a competent authority, or when reasonably necessary to establish or defend legal claims." },
          ],
        },
      ],
    },
    {
      heading: "5. Clinical Photographs, Videos and Testimonials",
      blocks: [
        "Hair and scalp photographs are taken during sessions to document progress. In-clinic clinical consent is recorded on a paper form signed by the patient or, where appropriate, their parent or guardian.",
        "Identifiable before-and-after photographs, videos, patient stories, and testimonials are used publicly only with separate, voluntary permission for that purpose. Declining publicity use does not affect your clinical care.",
        `To stop future uses, email ${EMAIL}. This is subject to practical and legal limits on material that has already been distributed.`,
      ],
    },
    {
      heading: "6. Cookies and Marketing Technology",
      blocks: [
        `Our website may use cookies and similar technologies to operate and to understand how it is used. For questions about cookies, or to opt out of optional cookies, contact ${EMAIL}.`,
      ],
    },
    {
      heading: "7. Retention and Safeguards",
      blocks: [
        "Clinical and transaction records are kept for as long as reasonably necessary for treatment and follow-up, resolving enquiries and disputes, and meeting medical, tax, accounting, and other legal requirements. Retention periods vary by record type.",
        `You may ask about your records or request deletion where legally permissible by emailing ${EMAIL}. Information that must be retained by law, or for an ongoing clinical or legal purpose, may not be erased immediately.`,
        `Access to clinical records is limited to authorised personnel, but no record system can guarantee absolute security. Please report privacy concerns to ${EMAIL}.`,
      ],
    },
    {
      heading: "8. Your Privacy Choices and Requests",
      blocks: [
        "Subject to applicable law, you may request information about how your data is processed, correction or updating, erasure where permitted, withdrawal of consent, grievance redressal, and nomination rights where available.",
        `Send requests to ${EMAIL} with the subject "HairDoc Privacy Request" and enough detail for us to locate your record. We may verify your identity before disclosing or changing clinical records.`,
        `You can stop marketing messages through an unsubscribe link, by replying "STOP" where supported, or by emailing ${EMAIL}. If you are not satisfied with our response to a grievance, you may use any complaint route available under applicable law.`,
      ],
    },
    {
      heading: "9. Updates and Contact",
      blocks: [
        "We may revise this policy when our clinic operations, technology, or the law changes. The current version will always be shown on this website.",
        `${COMPANY}, ${ADDRESS}. Email: ${EMAIL}. Phone: ${PHONE}.`,
      ],
    },
  ],
}

export const termsAndConditions: Policy = {
  title: "Terms & Conditions",
  description: "Terms governing use of the HairDoc website, enquiries, appointments and payments.",
  lastUpdated: LAST_UPDATED,
  intro: [
    "These Terms & Conditions govern your use of the HairDoc website and any enquiry, appointment request, or clinic-service payment you make with HairDoc. Transaction-specific terms communicated to you before payment also apply, subject to your consumer rights and other applicable law.",
  ],
  sections: [
    {
      heading: "1. Nature of Services",
      blocks: [
        "HairDoc provides paid hair and scalp consultations, diagnosis-led assessments, individual treatment planning, in-clinic sessions, and follow-up support. Every patient seeking treatment must first complete a paid consultation.",
        "The clinician decides whether a treatment is suitable after consultation and examination. Paying the consultation fee does not guarantee that a particular treatment will be recommended.",
        "Medicines or care materials recommended by a clinician are provided as part of an assessed, patient-specific care plan. They are not sold as independent online retail items, and we do not offer courier or home delivery.",
      ],
    },
    {
      heading: "2. Appointments and Clinical Decisions",
      blocks: [
        "Submitting a form, phone call, or WhatsApp message is an enquiry and does not guarantee an appointment. The clinic will confirm the branch, date, and time.",
        "In-clinic care depends on professional assessment, availability, and your informed consent. Please provide accurate medical information. You may decline a recommended procedure, but charges for consultations or services already performed remain payable.",
        "If you cannot attend, contact the clinic to request a new slot, subject to availability.",
      ],
    },
    {
      heading: "3. Fees and Payments",
      blocks: [
        "Consultation is a paid service for every patient seeking treatment. The consultation fee is communicated in Indian rupees (INR) before payment is collected. Treatment fees, taxes, and additional session charges are explained separately before you agree to proceed, and prepaid plan charges and inclusions are disclosed before purchase.",
        "Payment may be made at the clinic or through authorised online payment providers, and a receipt will be supplied as applicable. Payment by itself does not confirm an appointment until the clinic confirms the booking, and it does not establish suitability for or guarantee any result.",
        "Never send card PINs, OTPs, or full card details through enquiry forms or ordinary messages.",
      ],
    },
    {
      heading: "4. Rescheduling, Cancellation and Refunds",
      blocks: [
        "Consultation fees are non-refundable once the consultation is completed, as they pay for the clinician's time, examination, and advice. Fees for completed treatment sessions are likewise non-refundable. No particular result is guaranteed.",
        "For cancellations or missed prepaid appointments, the booking terms disclosed before payment apply. Rescheduling is subject to availability.",
        "These no-refund terms do not remove your legal rights. Duplicate or incorrect charges, payments for services the clinic cannot provide, and other legally required remedies are reviewed under our Cancellation & Refund Policy.",
      ],
    },
    {
      heading: "5. No Shipping or Online Retail Checkout",
      blocks: [
        "Consultations, assessments, procedures, and follow-ups are delivered as services, not shipped products. Please see our Shipping & Delivery Policy.",
      ],
    },
    {
      heading: "6. Health Information and Outcomes",
      blocks: [
        "Explanations and testimonials on this website are general information, not personalised diagnosis or medical advice. Clinical response varies from person to person, and no specific result is guaranteed. Follow your treating clinician's instructions and seek medical advice for any unexpected or worsening symptoms.",
      ],
    },
    {
      heading: "7. Website Use and Intellectual Property",
      blocks: [
        "You must not misuse the website, submit knowingly false information, interfere with its availability, or transmit harmful software. Website materials are owned by HairDoc or their respective rights holders unless stated otherwise. Third-party sites and communication platforms may have their own terms and privacy policies.",
      ],
    },
    {
      heading: "8. Privacy, Complaints and Governing Law",
      blocks: [
        `Your personal information is handled under our Privacy Policy. For transaction problems or service complaints, contact ${EMAIL} or ${PHONE}. These terms are governed by applicable Indian law and do not exclude non-waivable consumer rights or legal remedies.`,
        `Operator: ${COMPANY}. Registered address: ${ADDRESS}.`,
      ],
    },
  ],
}

export const cancellationRefundPolicy: Policy = {
  title: "Cancellation & Refund Policy",
  description: "HairDoc's policy on consultation and treatment cancellations, refunds and payment issues.",
  lastUpdated: LAST_UPDATED,
  intro: [
    "HairDoc is a healthcare clinic providing consultations, hair and scalp assessments, treatment sessions, and follow-up care. We do not sell or deliver retail products through this website, so product returns and exchanges do not apply.",
    "Our no-refund policy: every person seeking treatment must first attend a paid consultation. Once a consultation or treatment service has been provided, its fee is non-refundable. The consultation fee pays for the clinician's time, examination, assessment, and advice, not for a guaranteed diagnosis, recommendation, or outcome. Treatment fees likewise cover clinical services actually performed. Applicable charges and cancellation conditions are communicated before payment. This policy does not remove your legal rights or remedies for payment mistakes or services not provided.",
  ],
  sections: [
    {
      heading: "1. Consultation and Appointment Fees",
      blocks: [
        "Every patient seeking treatment must first attend a paid consultation, which covers the clinician's time discussing your concerns, taking your history, examining your hair or scalp, and explaining the findings.",
        "Once the consultation has taken place, the fee is non-refundable, even if you decide not to begin treatment or the clinician does not recommend a procedure.",
        "If you cancel or miss a prepaid appointment, the refund or rescheduling conditions communicated before payment apply. Please contact the clinic early to request another appointment, subject to availability.",
      ],
    },
    {
      heading: "2. Treatment and Follow-Up Fees",
      blocks: [
        "Refunds are not given for treatment sessions or follow-up services already performed. These charges cover the clinician's work, clinic resources, and services delivered. Stopping treatment part-way does not make completed sessions refundable.",
        "Clinical outcomes can vary, but this does not exclude remedies for any legally established deficiency in service.",
        "For advance payments or multi-session plans, the included sessions, schedule, total fee, any further charges, and cancellation terms are explained before payment. If the clinic cannot provide a paid component that has not yet been performed, it is reviewed under the exceptions below and applicable law.",
      ],
    },
    {
      heading: "3. Payment Corrections and Legally Required Exceptions",
      blocks: [
        "We will review potential refunds, reversals, or other remedies for duplicate payments, an incorrect amount charged, a failed transaction that was still debited, or a paid service not supplied because the clinic cannot deliver it.",
        "Where consumer law or another binding obligation requires a refund or other remedy, the no-refund rule does not override it. Dissatisfaction with a clinical outcome alone is not a ground for a refund.",
      ],
    },
    {
      heading: "4. How to Report a Payment Issue",
      blocks: [
        `Email ${EMAIL} or call ${PHONE} with the patient's name, registered phone number, branch, booked service, payment date and amount, transaction reference, and a short explanation.`,
        "Do not send full card numbers, OTPs, CVVs, or passwords. We will review the issue with the relevant clinic and payment provider and may ask for reasonable supporting information.",
      ],
    },
    {
      heading: "5. Processing of Approved Refunds",
      blocks: [
        "Approved or legally required refunds are communicated to you and initiated to the original payment method, in line with applicable law and payment-provider procedures.",
        "If a payment was debited without a confirmed service or transaction receipt, contact the clinic with the transaction reference so we can investigate. The time taken for the amount to reflect depends on your bank or payment provider.",
      ],
    },
    {
      heading: "6. Why Product Returns and Exchanges Do Not Apply",
      blocks: [
        "This website is for clinic consultations and treatments, not retail sales. A consultation or treatment session cannot be physically returned or exchanged once delivered. No products are shipped through the website, so courier returns and exchanges do not apply. Any statutory rights relating to items supplied as part of clinical care remain unaffected.",
      ],
    },
    {
      heading: "7. Contact",
      blocks: [
        `For cancellation, rescheduling, or payment assistance: ${EMAIL} or ${PHONE}.`,
        `${COMPANY}, ${ADDRESS}.`,
      ],
    },
  ],
}

export const shippingDeliveryPolicy: Policy = {
  title: "Shipping & Delivery Policy",
  description: "HairDoc provides clinic-based services only and does not ship products.",
  lastUpdated: LAST_UPDATED,
  intro: [
    "HairDoc is a clinic-based service provider. Our website does not offer retail checkout for physical products and does not provide shipping, courier delivery, or home delivery. Shipping charges, dispatch timelines, order tracking, and courier returns therefore do not apply.",
  ],
  sections: [
    {
      heading: "1. How Services Are Delivered",
      blocks: [
        "Every patient seeking treatment must first attend a paid consultation. After assessment, the treating professional may recommend a care plan. Consultations, treatment sessions, and follow-up visits take place at HairDoc's clinic locations.",
        "The branch, consultation fee, and appointment schedule are communicated before your visit and payment. Treatment fees, if any, are explained separately before you proceed.",
      ],
    },
    {
      heading: "2. Clinician-Recommended Care",
      blocks: [
        "After an individual consultation and assessment, a treating professional may recommend medicines or care materials as part of a patient-specific plan. These are not available for separate online purchase and are not shipped through the website.",
      ],
    },
    {
      heading: "3. Appointment and Service Confirmation",
      blocks: [
        `Submitting an enquiry does not confirm an appointment. Our clinic team will contact you to confirm the branch, date, and time, and will explain any fee and payment instructions before payment is accepted. For assistance, contact ${EMAIL} or ${PHONE}.`,
      ],
    },
    {
      heading: "4. Cancellations and Payment Issues",
      blocks: [
        "Because HairDoc delivers clinic services rather than retail orders, physical return shipping does not apply. Rescheduling, cancellations, and payment exceptions are covered by our Cancellation & Refund Policy.",
        `Operator: ${COMPANY}, ${ADDRESS}.`,
      ],
    },
  ],
}
