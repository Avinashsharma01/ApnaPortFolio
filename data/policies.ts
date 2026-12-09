export const policies = {
  privacy: {
    title: "Privacy policy",
    description:
      "How the frontend handles portfolio details, files and downloaded briefs.",
    sections: [
      [
        "Information you enter",
        "The portfolio and ambassador forms keep personal details in the current page’s memory. Reloading the page or closing the tab clears the active form. Selected files are handled locally. The downloadable portfolio brief contains filenames rather than file contents.",
      ],
      [
        "Selections and downloads",
        "Your template and pricing choices may be kept in the URL and in session storage for this browser tab. A downloaded brief is a local file under your control. Decide who should receive it before sharing.",
      ],
      [
        "Website delivery",
        "Your browser requests pages, fonts and images from the website host. The deployed host may process ordinary connection information. The owner must identify the hosting provider and its log retention practices before commercial launch.",
      ],
      [
        "Future order handling",
        "Before collecting submissions, the owner must publish the purpose of collection, recipients, retention period, access and deletion process, and a verified privacy contact.",
      ],
    ],
  },
  terms: {
    title: "Terms and conditions",
    description:
      "Proposed service scope, portfolio approvals and first-year plan terms.",
    sections: [
      [
        "Preparing a brief",
        "Visitors can explore fictional portfolio demos and prepare a local brief. Downloading a brief does not place an order or reserve a portfolio username.",
      ],
      [
        "Scope and approval",
        "Before any paid work begins, the customer and ApnaPortFolio must agree the selected plan, deliverables, revisions, hosting period, renewal terms, timeline and final price. Publishing requires customer approval.",
      ],
      [
        "Content and permissions",
        "Customers retain ownership of their original material and should only provide content they have permission to publish. Publishing permissions and any third-party licences must be confirmed in the final service agreement.",
      ],
      [
        "Hosting and domains",
        "Displayed prices cover the first year. Domain registration is charged separately. Renewal pricing and service arrangements must be confirmed before an order is accepted.",
      ],
    ],
  },
  "refund-policy": {
    title: "Refund policy",
    description:
      "Draft refund arrangements for review before ApnaPortFolio accepts paid orders.",
    sections: [
      [
        "Current ordering status",
        "The website prepares local briefs and accepts no payment. Preparing a portfolio brief creates no charge to refund.",
      ],
      [
        "Before accepting payment",
        "The owner must publish and obtain agreement to the cancellation rules, refund eligibility at each stage, any deductions for approved work or third-party costs, and processing timeframes.",
      ],
      [
        "Requesting a review",
        "The final policy must provide a verified channel for requesting a review and specify the information needed to identify a transaction. Customers should receive the approved policy before payment.",
      ],
    ],
  },
} as const;
