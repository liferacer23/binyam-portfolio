export const stories = [
  {
    path: 'engineering-leadership',
    title: 'Technical leadership in fintech',
    description: 'How Binyam Getachew leads financial software delivery, from defining the rules for a bid to reviewing the release and testing access controls.',
    intro: 'I’m Binyam Getachew, an engineering lead based in Dubai. At Tangible, I work with product, design and engineering teams on software for private market transactions.',
    sections: [
      ['Start with the decision a customer needs to make', 'An investor reviewing a position needs to know what they can do next. Before we build a screen, I work through the questions a buyer, seller or advisor will ask. Can this person see the listing? Can they submit a bid? What changes after a transaction moves to the next stage?', 'I use those answers to define the interface, the API contract and the checks that belong on the server. That gives designers, developers and QA a shared set of examples to test.'],
      ['Make the failure cases visible', 'A dashboard can look right while a request is still pending or a user has lost access. I review how the interface handles late responses, rejected requests and changes made by another user. The goal is for someone to understand what happened and what they can do next.', 'In SprintOS, I applied this approach to the issue board. A drag updates the board immediately. If the server rejects the change or detects a conflicting version, the board can roll back instead of silently losing someone else’s work.'],
      ['Review the release as a team', 'I use code reviews to explain architectural choices and help engineers spot dependencies between the frontend and backend. Before release, I work with QA and infrastructure teams to check the end-to-end workflow and plan how we’ll investigate problems in production.', 'PulseOps demonstrates that last part. It tracks latency, error rates and failed checks, then groups repeated failures into one incident. The timeline helps an engineer see when the problem started and when the service recovered.']
    ],
    links: [['Explore SprintOS','https://sprintos-azure.vercel.app'],['Explore PulseOps','https://pulseops-roan.vercel.app']]
  },
  {
    path: 'full-stack-fintech',
    title: 'Full-stack fintech development',
    description: 'A case study in building FinScope with Next.js, TypeScript and PostgreSQL, covering bank statement imports, reconciliation and financial reporting.',
    intro: 'I built FinScope to help people understand where their money goes across multiple accounts. The hardest part was making the numbers trustworthy when statements overlap, currencies differ or a transfer looks like an expense.',
    sections: [
      ['Give people a chance to review the import', 'A bank statement can use unfamiliar column names, inconsistent date formats or separate columns for money in and money out. FinScope parses supported CSV and PDF tables in the browser. The user maps the columns, previews the rows and excludes anything that should stay out of the ledger.', 'The server receives the reviewed rows. It writes them in a PostgreSQL transaction so a failed import cannot leave an account with only part of a statement.'],
      ['Handle repeated purchases and overlapping files', 'Two identical purchases on the same day may both be real. A rule that drops everything with the same date and amount would lose transactions. The import logic checks for overlap while preserving repeated purchases, and a user can reverse an import from its history.', 'Reconciliation then compares the recorded balance with the ledger. It gives people a way to investigate a difference before using the account in a report.'],
      ['Keep money precise across currencies', 'I use decimal arithmetic for balances and amounts. Reports use exchange rates dated on or before each transaction, and the application flags missing rates. Internal transfers stay out of income and spending totals so moving money between accounts does not look like new income.', 'The interface uses React and Next.js with TypeScript. Prisma connects the application to PostgreSQL, and Recharts turns the ledger into cash-flow and spending views. The demo lets you explore the workflow with sample data.']
    ],
    links: [['Try FinScope','https://finscope-kohl.vercel.app'],['Read the source','https://github.com/liferacer23/finscope']]
  },
  {
    path: 'claude-mcp',
    title: 'Building MCP tools for Claude',
    description: 'Binyam Getachew explains how he develops read-only Model Context Protocol tools for Claude and uses AI in software engineering.',
    intro: 'When a team asks Claude which listings have bids or where a transaction stands, the answer depends on current data and the permissions of the person asking. I worked on the engineering that makes those questions possible in a financial platform.',
    sections: [
      ['Give Claude a specific job', 'Model Context Protocol (MCP) lets an application expose tools that an AI assistant can call. In this case, the tools read information about listings, bids and transactions. A user can ask for a summary, then follow up on a particular part of the workflow.', 'The server uses the application’s existing API and read-only permissions. This keeps access rules close to the data and gives the assistant a defined set of operations.'],
      ['Separate client environments', 'I contributed to the work of adapting the server for separate client environments. I worked on checks that limit access to the intended users, protect sensitive fields and make tool calls traceable.', 'One design question was how to tell the difference between information that does not exist and information the user is not allowed to see. Those two cases need different explanations if someone is going to act on the answer.'],
      ['Use Claude Code in day-to-day development', 'I use Claude Code to trace requests across the frontend, API and database. For a change to a bidding workflow, I can ask it to find the validation rules and propose tests for the cases where a bid should be rejected.', 'I check the proposed changes against the code and the business requirements, run the relevant tests and inspect the result. That review matters especially when a change affects permissions or money.']
    ],
    links: [['Read my AI experience','/#ai'],['Discuss a project','/#contact']]
  }
];
