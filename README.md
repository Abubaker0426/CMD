
  # CMD

  This is a code bundle for CMD. The original project is available at https://www.figma.com/design/w2nnwOgXJHm1Z0aepo2aAk/CMD.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  



  <!-- master creation flow  -->
  DummyData → masterConfigs → MasterTable → UI
  API Backend → useMasterData hook → masterConfigs → MasterTable → UI

  config file is the main file that handels the dummy data 
  master table is the main component that renders the table



<!-- master creation flow  -->
<!-- Your system follows this structure: -->
MasterCreationTab (Main Page)
        │
        │ uses
        ▼
useMasterData (Custom Hook for CRUD logic)
        │
        │ sends data
        ▼
MasterTable (Reusable table UI)
        │
        │ configuration comes from
        ▼
masterConfigs (Defines all master types)

<!-- So the flow is: -->
Config → Hook → Page → Table



<!--  -->

masterConfigs.ts (Configuration System)

This is the brain of your system.

It defines how each master type behaves.


Example:
'mc-type': {
  title: 'M/C Type',
  endpoint: 'mc-types',
  columns: [{ key: 'mcType', label: 'M/C Type', editable: true }],
  initialData: McTypeData,
}


<!--  This tells the system: -->

| Property    | Meaning               |
| ----------- | --------------------- |
| title       | What to display in UI |
| endpoint    | API endpoint          |
| columns     | Table columns         |
| initialData | Default data          |
| getNewRow   | How to create new row |


<!-- useMasterData Hook -->

This hook handles CRUD logic.
| Function   | Purpose               |
| ---------- | --------------------- |
| addRow     | Add new row           |
| updateRow  | Update field          |
| deleteRow  | Delete row            |
| saveData   | Save to API           |
| editableId | Row currently editing |



















Golded --> rule 
  ┌─────────────────────────────────────────────────────┐
│     CONFIG FILE                                     │
│     • What to display                               │
│     • How it looks                                  │
│     • Endpoint NAME (not URL)                       │
│     • Empty initial data                            │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│     API ROUTES (Server)                             │
│     • REAL backend connection                       │
│     • Authentication                                │
│     • Data transformation                           │
│     • Error handling                                │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│     HOOK (Client)                                   │
│     • Fetches from /api/{endpoint}                  │
│     • Client-side state                             │
│     • Loading/error states                          │
└─────────────────────────────────────────────────────┘



the good approach  of big MNC companys 
┌─────────────────────┐
│    Presentation     │ ← Your MasterTable
│    (UI Components)  │
├─────────────────────┤
│      Business       │ ← Your useMasterData hook
│       Logic         │
├─────────────────────┤
│      Data Access    │ ← Your API routes
│        Layer        │
└─────────────────────┘




<!-- 
npx tsc --noEmit
npm run typecheck     # type-check only — no output files, fast feedback
npm run lint          # check src/ — fails on any warning
npm run lint:fix      # auto-fix what can be fixed
npm run format        # format all src/**/*.{ts,tsx,css}
npm run format:check  # check formatting without writing (good for CI) 
-->
