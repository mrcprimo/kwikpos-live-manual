// Manual content, adapted from "KwikPOS Live User Manual" (OneClickTech, 2026).
// Body text uses a small Markdown subset rendered by markdown.ts:
//   paragraphs, "- " lists (indent two spaces to nest), "### " headings,
//   "> " notes, **bold** and `code`.

export interface Topic {
  id: string;
  title: string;
  /** Screenshot file name in public/screenshots, without extension. */
  shot?: string;
  /** Path of the screen inside KwikPOS Live, shown as a breadcrumb. */
  appPath?: string;
  summary: string;
  body: string;
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
  icon: string;
  intro: string;
  topics: Topic[];
}

export const APP_URL = 'https://insights.kwikpos.ph/kwikpos-live-sales/';

export const CHAPTERS: Chapter[] = [
  // ───────────────────────────── 1. Dashboard
  {
    id: 'dashboard',
    number: '01',
    title: 'Dashboard',
    icon: 'chart',
    intro: 'The Sales Analytics dashboard gives you a one-screen view of how your branches are performing.',
    topics: [
      {
        id: 'filter-panel',
        title: 'Filter Panel',
        shot: 'dashboard-sales',
        appPath: 'Dashboards › Sales Analytics',
        summary: 'Choose which branches and dates the dashboard and sales reports show.',
        body: `
The filter panel sits at the top of the Sales Analytics dashboard and every Sales Report page. By default, the system shows data from **all branches for the last 7 days**.

- **Define criteria:** Select specific branches, a dynamic date preset (for example "This Year"), or a custom date range.
- **Apply filters:** Click **Apply** (Search) to update the data on the screen.
- **Persistent filtering:** When you move to other report pages, your branch selection carries over automatically.
- **Reset:** Click **Clear** to remove all filters and return to the default view.
`,
      },
      {
        id: 'summary-metrics',
        title: 'Summary Metrics',
        shot: 'dashboard-sales',
        appPath: 'Dashboards › Sales Analytics',
        summary: 'Quick cards that total up your sales for the filtered period.',
        body: `
These cards give you a quick snapshot of your performance. The numbers update automatically when you change the filters.

- **Total Gross Sales:** Total revenue before any deductions.
- **Total Net Sales:** Actual revenue after deductions (for example discounts and refunds).
- **Total Transactions:** Number of receipts or invoices processed.
- **Total Sold Items:** Total quantity of individual products sold.
- **Average Ticket Size:** Average spend per transaction.
`,
      },
      {
        id: 'charts',
        title: 'Sales Charts',
        shot: 'dashboard-sales',
        appPath: 'Dashboards › Sales Analytics',
        summary: 'Net sales trend, branch comparison, item ranking and payment breakdown.',
        body: `
### Net Sales Summary
This chart shows your net sales trend over the selected period.

- **View toggle:** Use the buttons at the top right to switch between a **Line** and a **Bar** graph.
- **Tooltips:** Hover over any point to see the exact date and net sales amount for that day.

### Detailed performance charts
- **Branch Sales Comparison:** Shows Net Sales (dark green) and Gross Sales (yellow) side by side for each selected branch. Turn on **Show Previous Year Data** to compare against the same period last year.
- **Item Ranking:** Lists your top-selling items in descending order, so you can see which products drive the most volume.

### Sales & payment breakdown
- **Payment Methods:** A pie chart of transactions by payment type (for example Cash, Card, ATM, Other).
- **Revenue Share by Order Type:** A donut chart of how revenue is split across order types (for example Dine In, Take Out, Grab).
`,
      },
      {
        id: 'average-daily-sales',
        title: 'Average Daily Sales',
        shot: 'dashboard-sales',
        appPath: 'Dashboards › Sales Analytics',
        summary: 'Daily sales trend with a monthly summary table.',
        body: `
This section shows your daily sales trend together with a monthly breakdown table.

- **Day filter:** Use the dropdown at the top right of the chart to show **All** days, or only **Weekday** or **Weekend** sales.
- **Summary table:** Below the chart, this table summarizes total and average sales by month.
- **Sort and filter:** Click the funnel icon next to any column header (Month, Total Sales, Days, Ave Sales) to sort or filter that column.
`,
      },
    ],
  },

  // ───────────────────────────── 2. Sales Reports
  {
    id: 'sales-reports',
    number: '02',
    title: 'Sales Reports',
    icon: 'report',
    intro: 'Detailed reports on sales, items, cashiers, payments, discounts and voids. All reports use the same filter panel as the dashboard.',
    topics: [
      {
        id: 'sales-summary',
        title: 'Sales Summary',
        shot: 'sales-salesummary',
        appPath: 'Sales › Reports › Sales Summary',
        summary: 'A table of sales per branch with totals, exports and drill-down.',
        body: `
This page shows a detailed table of your sales data together with key totals.

- **Summary metrics:** Cards at the top show **Total Items** (orange), **Gross** sales (gray), **Discounts** (green) and **Net Sales** (blue) for the current filter.

### Table controls
These tools sit above the table and work the same way on most report pages:

- **Download:** Click **Excel** or **PDF** to export the table.
- **Search Keyword:** Type a term to filter the table rows.
- **Sort:** Use the sorting dropdown (for example "Branch (Ascending)") to order the rows.
- **Column selector:** Use the columns dropdown (for example "13 columns selected") to show or hide columns.

### Data table and actions
- **View details:** In the **Action** column, click **Transactions** or **Items** to drill down into that branch's records.
- **Navigation:** Scroll sideways to see more columns (such as Total VAT, Non-VAT, Zero Rated and VAT Exempt), and use the page arrows to move between pages.
`,
      },
      {
        id: 'sales-summary-details',
        title: 'Transactions & Items View',
        shot: 'sales-salesummary',
        appPath: 'Sales › Reports › Sales Summary › Transactions',
        summary: 'Drill into the transactions and items behind a branch total.',
        body: `
### Sales Summary details
Open this view by clicking **Transactions** or **Items** in the main Sales Summary table. It lists the individual records for the selected branch.

- **Navigation:** Click the green back arrow (←) at the top left to return to the Sales Summary.
- **Table controls:** The same Download, Search, Sort and Column Selector tools are available.
- **Action icons:** At the left of each row:
  - **Eye icon:** View the full details of that transaction.
  - **Box icon:** View the items purchased in that transaction.

### Sales transaction detail
Open this view by clicking the **Box icon** (Items) on a record. It shows an itemized breakdown of a single transaction.

- **Navigation:** Click the green back arrow (←) to return to the Transactions list. The header shows the **Transaction No** you are viewing.
- **Item details:** The table lists every product in the transaction, with its Barcode, Description, Quantity (Qty), Selling Price (Srp) and the Gross/Net and VAT breakdown per item.
`,
      },
      {
        id: 'item-ranking',
        title: 'Item Ranking',
        shot: 'sales-itemranking',
        appPath: 'Sales › Reports › Item Ranking',
        summary: 'Find your best and least selling products.',
        body: `
This report breaks down product performance so you can find your most and least purchased items for the selected filters.

- **Highlights:** Cards at the top show your **Best Selling Item** (orange) and **Least Selling Item** (gray).
- **Ranking chart:** A horizontal bar chart ranks your top-selling items. Hover over a bar to see the exact quantity sold.
- **Item table:** Lists every sold item with its Barcode, Category, total Quantity and Total Amount.
- **Table controls:** Download, Search, and filter by **Quantity Sold**, **Amount Sold** or **Both**. Turn on **Exclude Zero Amount Sold** to hide items with no sales value.
`,
      },
      {
        id: 'cashier-sales',
        title: 'Cashier Sales',
        shot: 'sales-cashiersales',
        appPath: 'Sales › Reports › Cashier Sales',
        summary: 'Daily sales and payments collected by each cashier.',
        body: `
This report gives a daily breakdown of sales and payments, tracked by cashier or system user.

- **Table controls:** Export (Excel/PDF), search, sort and choose visible columns.
- **Cashier breakdown:** Review each user's Net and Gross sales for each date.
- **Payment and adjustment details:** Scroll sideways to see totals for every payment method (for example Cash, Card, ATM, Gift, Check, Deferred, Other) and the total Voids and Discounts handled by that cashier.
`,
      },
      {
        id: 'sales-by-period',
        title: 'Sales By Period',
        shot: 'sales-salesbyperiod',
        appPath: 'Sales › Reports › Sales By Period',
        summary: 'Compare sales by hour, day, month or day of the week.',
        body: `
Use the **Period** dropdown in the filter panel to look at sales across different time intervals. The summary cards highlight your best-performing **Peak** period. Each view has a chart and a data table.

- **Hourly Sales:** Sales for each hour of the day (12:00 AM to 11:00 PM). Useful for finding your busiest hours and planning staff schedules.
- **Daily Sales:** Sales for each day in the selected date range. Use it to spot dates with unusually high or low volume.
- **Monthly Sales:** Sales totals per month (for example Jan, Feb, Mar). Good for tracking overall performance and seasonal trends.
- **Day of the Week Sales:** Sales grouped by weekday (Sunday to Saturday). Shows which days are consistently strongest or weakest.
`,
      },
      {
        id: 'tender-sales',
        title: 'Tender Sales',
        shot: 'sales-tendersales',
        appPath: 'Sales › Reports › Tender Sales',
        summary: 'Revenue collected per payment method.',
        body: `
This report tracks the payment methods (tenders) used in your transactions, so you can see how customers prefer to pay.

- **Tender summary and chart:** The main table shows total revenue per payment type (for example Cash, Card, ATM), with a pie chart for a quick visual breakdown.
- **Other tender breakdown:** Click the icon next to **OTHER** in the summary table to open a pop-up with your third-party or digital payment channels (for example Grab, FoodPanda, GCash). Click a tender row for a more detailed view that includes the reference column.
- **Tender Sales Detail:** Lists individual transactions with the amount paid by each method per receipt. Standard export, search, sort and column controls are available.
`,
      },
      {
        id: 'discount-report',
        title: 'Discount',
        shot: 'sales-discount',
        appPath: 'Sales › Reports › Discount',
        summary: 'Daily totals for each type of discount given.',
        body: `
This report tracks the total value of discounts applied to your transactions over the selected period.

- **Discount comparison chart:** A bar graph comparing daily totals for each discount type (for example Senior Citizen, PWD). Hover over a bar to see the exact amount for that date.
- **Discount detail table:** A daily breakdown below the chart, with the standard export, search, sort and column controls.
- **Categorized tracking:** Daily totals are split into legal and promotional categories (such as Senior Citizen, PWD, Solo Parent and VAT Privilege) to make auditing and compliance easier.
`,
      },
      {
        id: 'order-type-report',
        title: 'Order Type',
        shot: 'sales-ordertype',
        appPath: 'Sales › Reports › Order Type',
        summary: 'Revenue and spending habits by Dine In, Take Out, delivery and more.',
        body: `
This report analyzes revenue and customer spending by fulfillment method (for example Dine In, Take Out, Grab).

- **Revenue Share by Type:** A donut chart of how total sales are split across order types.
- **Spending behavior:** A bar chart comparing the **Median** (typical) and **Average** order values for each order type. Hover over a bar to see the exact value.
- **Performance and insight cards:** Use the arrows at the bottom to page through a summary card for each order type. Each card shows Total Orders, Share %, Typical vs. Actual Spend, and automatic text insights about trends and anomalies.
`,
      },
      {
        id: 'post-void',
        title: 'Post Void',
        shot: 'sales-postvoid',
        appPath: 'Sales › Reports › Post Void',
        summary: 'An audit trail of cancelled transactions and why they were voided.',
        body: `
This report tracks cancelled transactions, so you can monitor void reasons and keep a clear audit trail.

- **Void reasons chart:** A pie chart of why transactions were voided (for example Customer Changed Mind, Wrong Punch).
- **Void details table:** A log of every voided transaction, with the standard download, search and sort controls.
- **Audit trail:** Each row shows when the void happened (Date and Time), the Total Price, the Cashier who processed it, the user who authorized it, and the recorded Reason.
`,
      },
      {
        id: 'product-mix',
        title: 'Product Mix',
        shot: 'sales-productmix',
        appPath: 'Sales › Reports › Product Mix',
        summary: 'Sales of each product, including its variants and modifiers.',
        body: `
This report shows how individual products perform, including items with variants, modifiers or flavor combinations.

- **Expandable item families:** Products with variations are grouped under a **Family Total** row. Click the green arrow (>) on the left to expand it and see every variant sold (for example exact flavor combinations).
- **Item metrics:** Barcode, Product Name, Quantity (Qty) Sold, Total Sales for the parent item and each variant, and % Sales contribution.
- **Export:** Click **Excel** at the top right to download the report.
`,
      },
      {
        id: 'download-reports',
        title: 'Download Reports',
        shot: 'sales-downloadreports',
        appPath: 'Sales › Reports › Download Reports',
        summary: 'Export one or more reports at once without opening each page.',
        body: `
Use this page to set up and export reports without opening each report page.

- **Account details:** Your **Username** and **Company** are filled in from your login.
- **Report configuration:** Fill in the required fields (marked with \`*\`):
  - **File Format:** Choose a **PDF** document or an **Excel** spreadsheet.
  - **Reports Selection:** Choose one or more reports from the dropdown.
  - **Excel Export Option:** Appears only when you choose Excel and more than one report.
    - **Separate Files (ZIP):** A compressed folder with one Excel file per report.
    - **Single Workbook (Tabs):** One Excel file with each report on its own tab.
  - **Date Range:** Pick a preset (for example "This Year") or use the calendar icon for a custom range.
  - **Branches:** Select one or more branches to include.
- **Generate file:** Click the green **Download** button to save the file(s), or **Clear** to reset the form.
`,
      },
      {
        id: 'report-comparison',
        title: 'Report Comparison',
        shot: 'sales-reportcomparison',
        appPath: 'Sales › Reports › Report Comparison',
        summary: 'Compare two reports side by side across dates, branches or report types.',
        body: `
This page lets you view two reports side by side to compare performance across timeframes, branches or report types.

- **Global controls** (top right):
  - **Compare:** Runs and refreshes both panels at the same time.
  - **Clear All:** Resets the filters in both panels to their defaults.
- **Report A and Report B panels:** Each panel has its own settings.
  - **Independent filters:** Choose the report type, company, store/branch and date range for each side.
  - **Panel actions:** **Clear** resets that panel. **Copy** copies its filters to the other side so you can adjust quickly.
- **Comparative tables:** After you click **Compare**, the two tables appear side by side, each with its own search and page controls.
`,
      },
      {
        id: 'staff-attendance',
        title: 'Staff Attendance',
        shot: 'sales-attendance',
        appPath: 'Sales › Reports › Staff Attendance',
        summary: 'Digital time records (DTR): time in and out, late minutes and overtime per staff.',
        body: `
**Staff Attendance – Digital DTR** shows each staff member's shift schedule and actual time in and out, and keeps a log of manual adjustments.

### Find records
- **Collection**, **Group** and **Branch:** choose which branches to include.
- **Month:** pick the month to view (for example 11/2026).
- **Filter by Staff Name:** choose one or more staff, or type in **Search staff name...**.

### Read the table
Each row is one staff member on one date:

- **Employee Info** and **Date**
- **Shift Schedule:** the shift they were scheduled for.
- **Time In** and **Time Out:** their actual clock times.
- **Total Working Hrs**, **Late (Mins)** and **OT (Hrs)** (overtime).
- **Override Reason:** the reason recorded when a time was adjusted manually.
- **Status** and **Actions**

### Export
Click **Export DTR** to download the time records.

### Shift Settings
Click **Shift Settings** at the top right to set the schedules used for late and overtime:

- **Global Shift Defaults:** the **Global Shift Start**, **Global Shift End** and **Grace Period (Mins)** that apply to everyone. The grace period is how many minutes after the shift start a time-in still counts as on time.
- **Staff Default Schedules:** give a staff member their own **Default Shift Start** and **Default Shift End**. Anyone without their own times uses the global shift. **Reset All to Global** clears all individual schedules.
- Click **Save Changes** to apply, or **Cancel** to close without saving.
`,
      },
      {
        id: 'bir-report',
        title: 'BIR Report',
        shot: 'sales-birreport',
        appPath: 'Sales › Reports › BIR Report',
        summary: 'Monthly BIR summary of sales, deductions and VAT for one branch.',
        body: `
The **BIR Summary Report** gives one branch's monthly sales summary for BIR (Bureau of Internal Revenue) reporting.

### Run the report
1. Choose the **Month**.
2. Choose the **Branch**. The report covers one branch at a time.
3. Click **Apply**. Click **Clear** to start over.
4. Click **Excel** to download the report.

### What it shows
- **Summary cards:** **Gross Sales**, **Net Sales**, **Total Deductions** and **VAT Payable** for the month.
- **Company details:** the company name with the **Software Name**, **Serial No.**, **Machine No.** and **Terminal No.** printed on BIR reports.
- **Report table:** the detailed figures for the month, shown after you click **Apply**.
`,
      },
      {
        id: 'custom-report',
        title: 'Custom Report',
        shot: 'sales-custom-report',
        appPath: 'Sales › Reports › Custom Report',
        summary: 'Build your own chart from groups of items, and save it as a report.',
        body: `
The **Report Builder** lets you make your own chart by grouping items together, for example comparing "Chocolate Flavors" against "Fruit Flavors".

### The screen
- **Period:** choose the **year**, then **ALL** or a single month (**JAN** to **DEC**).
- **Report tabs:** your saved reports appear as tabs. Click **+ New Report** to start another.
- **Report Configuration** (left): the report's settings. Click **Configuration** (or the arrow) to show or hide it.
- **Live Preview** (right): the chart, updated as you change the settings.
- **Back:** leave the builder.

### Build a report
1. Enter a **Report Name**.
2. Choose the **Data Source** (for example **Finished Goods**).
3. Choose the **Calculation Type**: **Sales** (total sales amount) or **Count** (number of items sold).
4. Choose the **Chart Type**: **Pie**, **Vertical Bar** or **Horizontal Bar**.
5. Under **Groups**, click **Create your first group**. Enter a **Group Name** and choose the items in **Select Items**, then click **Save**. Add as many groups as you need; each group becomes one slice or bar.
6. Check the **Live Preview**, then click **Save Report**.

> Each item can belong to only one group. Items already used in another group are greyed out. Remove an item from its group first if you want to move it.
`,
      },
    ],
  },

  // ───────────────────────────── 3. Email Notification
  {
    id: 'email-notification',
    number: '03',
    title: 'Email Notification',
    icon: 'mail',
    intro: 'Have reports emailed to you automatically on a schedule.',
    topics: [
      {
        id: 'notification-settings',
        title: 'Notification Settings',
        shot: 'notification-notificationsettings',
        appPath: 'Email Notification › Notification Settings',
        summary: 'Schedule reports to be sent to your inbox.',
        body: `
Use this page to schedule reports to be emailed to you automatically.

- **Recipients:** Enter the main address in **Primary Email**. To add more recipients, type each address in **CC Emails** and press **Enter** after each one.
- **Automation:** Use the **Enable** toggle to turn scheduled emails on or off. Set the delivery time in **Set Time**.
- **Report configuration:** Choose the **Report Format** (PDF or Excel), the reports in **Reports Selection**, and the **Branches**.
- **Data frequency:** Use **Date Range of Report** to choose how much data each email covers: **Daily**, **Weekly** or **Monthly**.
- **Save:** Click the green **Save Changes** button at the bottom right to activate the schedule.
`,
      },
    ],
  },

  // ───────────────────────────── 4. Product Maintenance
  {
    id: 'product-maintenance',
    number: '04',
    title: 'Product Maintenance',
    icon: 'box',
    intro: 'Set up your products: departments, categories, units, items, customizations, recipes, templates and POS hotkeys.',
    topics: [
      {
        id: 'standard-controls',
        title: 'Standard Controls',
        shot: 'product-department',
        appPath: 'Product Maintenance',
        summary: 'Search, Import, Add and Edit work the same way on every list.',
        body: `
Most Product Maintenance pages share the same controls:

- **Search Keyword:** Find entries in the table quickly.
- **Import:** Upload a list of entries in bulk.
- **+ Add:** Create a single new entry.
- **Edit (pencil icon):** Click it in the **Action** column to change an entry.
`,
      },
      {
        id: 'department',
        title: 'Department',
        shot: 'product-department',
        appPath: 'Product Maintenance › Product › Department',
        summary: 'The top-level groups for your products, such as Food and Beverage.',
        body: `
When you create a department, enter:

- **Department Code:** A unique number that identifies the department.
- **Department Description:** The department name (for example "Food" or "Beverage").
`,
      },
      {
        id: 'category',
        title: 'Category',
        shot: 'product-category',
        appPath: 'Product Maintenance › Product › Category',
        summary: 'Sub-groups that belong to a department.',
        body: `
Categories are sub-groups that must be linked to an existing department. When you create one, enter:

- **Category Code:** A unique number that identifies the category.
- **Category Description:** The category name (for example "French Fries" or "Flavors").
- **Department:** Select the parent department from the dropdown.
`,
      },
      {
        id: 'item-unit',
        title: 'Item Unit',
        shot: 'product-unit',
        appPath: 'Product Maintenance › Product › Unit',
        summary: 'How items are measured, and how bulk units convert to base units.',
        body: `
Units define how items are measured and tracked in inventory, such as pieces (pcs), kilograms (Kg) or grams. When you add a unit, set its conversion so that inventory is deducted correctly.

- **Unit Description:** The name of the unit (for example "grams" or "Kg").
- **Measurement Category:** Choose **Grams**, **Pcs** or **Ml** with the toggle buttons.
- **Unit Conversion (the "smallest unit" rule):** Tells the system how to break a larger unit down into its smallest trackable unit.
  - **Base unit** (for example grams, pcs): If this is the smallest unit you track, leave the conversion at **1.0** and select **None**. The table shows it as "No conversion set".
  - **Larger unit** (for example Kg): Enter how many base units it contains. For kilograms, enter **1.0 unit = 1000** and select **grams**.
- **Active Status:** Turn the unit on or off for use in the system.
`,
      },
      {
        id: 'storage-area',
        title: 'Storage Area',
        shot: 'product-storagearea',
        appPath: 'Product Maintenance › Product › Storage Area',
        summary: 'The physical places where items are kept.',
        body: `
Storage areas are the physical locations where items are kept. They appear as the **Storage Area** option on the Items Master page.

- **Area Code** (required): A unique code for the location (for example 01).
- **Area Name** (required): A descriptive name (for example "Main Warehouse" or "Kitchen Walk-in").
`,
      },
      {
        id: 'items-master',
        title: 'Items Master',
        shot: 'product-masteritems',
        appPath: 'Product Maintenance › Product › Items Master',
        summary: 'The central list of all your products, ingredients and materials.',
        body: `
Items Master is your central database of products, ingredients and materials. Besides the standard controls, this list has **Bulk Edit** and **Bulk Delete** for changing many items at once.

When you add or edit an item, use the side menu to move between sections. Required fields are marked with \`*\`.

- **Core setup:** **Product Details**, **Pricing & Options**, **Inventory & System**, and **Product Image** (attach a JPG or PNG up to 5MB, or use an image URL).
- **Module shortcuts:** The **Composition**, **Template**, **Product Customization** and **Hot Buttons** tabs let you set those up while you create the item. Each of these also has its own page.

### Product Details
- **Core details:** Enter the **Item Barcode\\***, **Item Code\\***, **Item Name\\*** and **Receipt Name\\*** (the name printed for customers). You can add an optional description.
- **Classification and storage:** Link the item to its **Department\\*** and **Category\\***. You can also assign a **Storage Area** and mark it as a **Perishable Item**.

### Pricing & Options
- **Selling prices:** Enter the **Cost Price** and **Markup** to set the main **Price\\***. You can add up to four alternative sell prices.
- **Product features:** Use the checkboxes to mark the item as a **Finished Good**, **Raw Material**, **Composition**, **Non-VAT** or **Discount Exempt**.
- **Maximum discountable:** Limit discounts by **Amount** or **Percentage**. You can also set overrides for when premium presets are active.

### Inventory & System
- **Stock controls:** Set the **Minimum** and **Maximum Inventory Levels** for stock tracking and reorder alerts.
- **Unit measurement:** Choose the **Unit Type\\*** (Grams, Pcs or Ml) and the **Unit\\*** from the units you created in Item Unit.
- **System settings:** Set **Printer Assignments\\*** so orders for this item go to the right station (for example Kitchen Printer or Bar Printer).
`,
      },
      {
        id: 'product-image',
        title: 'Product Image',
        shot: 'product-masteritems',
        appPath: 'Product Maintenance › Product › Items Master',
        summary: 'Add a picture so staff can find the item quickly on the POS.',
        body: `
Attach an image so staff can identify the item quickly on the POS.

- **Upload File:** Click the green button to browse, or drag an image into the box.
- **Image URL Link:** Switch to this option to paste a direct link to an image.
- **Requirements:** JPG or PNG, up to **5MB**.
- **Best practice:** Use clear, well-lit images with the same aspect ratio (square works well) so product grids look even.

### Using Google Drive images
Standard Google Drive share links do not display correctly. Use this format instead:

\`https://lh3.googleusercontent.com/d/FILE_ID\`

1. Set the image's sharing to **Anyone with the link**.
2. Copy the share link. It looks like \`https://drive.google.com/file/d/FILE_ID/view?usp=sharing\`.
3. Copy the part between \`/d/\` and \`/view\`. That is the File ID.
4. Paste it into the format above.
`,
      },
      {
        id: 'bulk-images',
        title: 'Bulk Images',
        shot: 'product-bulkimage',
        appPath: 'Product Maintenance › Product › Items Master › Bulk Images',
        summary: 'Upload many product photos at once and link them to items.',
        body: `
The **Bulk Image Hub** lets you add photos for many products in one go, instead of opening each item.

To open it, click **Bulk Images** at the top of **Items Master** (it is also in the **⋮ More Actions** menu). Click the back arrow at the top left to return to Items Master.

### The screen
- **Progress bar** (top): how many products have a photo. **Saved** (green) are live, **staged** (blue) are linked but not saved yet, and **missing** (grey) still need a photo.
- **Products** (left): every item, with a **Needs Image** or **Linked** tag. Search by barcode, code or name, filter by department and category, and use the **All**, **Missing**, **Assigned** and **Staged** tabs. Switch between list and grid view with the icons at the top right of the panel.
- **Media Pool** (middle): the photos you have added. Filter with **All**, **Unused** and **Paired**.
- **Pair & Inspection** (right): a large preview of the selected product's photo and its details (name, barcode, code, price, status).

### 1. Add photos to the Media Pool
- **Upload from your computer:** drag photos onto the dashed box, click **browse**, or use the **upload icon** at the top right. JPG, PNG, WEBP and GIF are supported, and you can pick several files at once.
- **Google Drive:** click **Import from a Drive folder** (or the **G** icon) to bring in every photo from a folder.
- **Links or CSV:** click **paste links / CSV** (or the **link icon**) to import image links, or a CSV with a **barcode** and a **URL** on each row.

### 2. Link photos to products
- **Automatically:** name each photo after the item's **barcode** or **item code** (for example \`4800123.jpg\`), then click **Auto-Match**.
- **One at a time:** click a product on the left, then **double-click** a photo in the Media Pool, or **drag** the photo onto the product. You can also select both and click **Link Image to Product**.
- **Many products, one photo:** tick the products' boxes (hold **Shift** and click to tick a range), then assign the photo. One image can be used by many products.
- **Work through the gaps:** click **Next Missing Image Item →** to jump to the next product without a photo.
- **Undo a link:** select the product and click **Remove / Unlink Image**.

### 3. Save
Links you make are **staged** first. Click **Save** at the top right (it shows how many changes are waiting) to apply them.

> Staged links are not saved until you click **Save**. Check the progress bar before you leave the page.
`,
      },
      {
        id: 'item-visibility',
        title: 'Item Visibility',
        shot: 'product-masteritems',
        appPath: 'Product Maintenance › Product › Items Master › ⋮ More Actions › Item Visibility',
        summary: 'Hide a product from the POS sales screen without deactivating it.',
        body: `
Control which products appear on the main POS sales screen (Sales Entry) without deactivating them.

- **Where to find it:** On **Items Master**, click the **⋮ (More Actions)** button at the top right and choose **Item Visibility**.
- **Find products:** Use **Search products...**, or filter by **Department** and **Category**. The count at the bottom shows how many items are listed.
- **Visibility toggle:** Switch a product between **Visible** (green) and **Hidden** (grey).
- **What it does:** A product set to **Hidden** no longer appears on the POS **Sales Entry** screen. It stays active, so it can still be used in product customizations, add-ons and combos.
- **Close:** Click **Close** when you are done.

> Use Item Visibility for things like add-ons or ingredients that should only be chosen inside a customization, not rung up on their own.
`,
      },
      {
        id: 'archive-item',
        title: 'Archive an Item',
        shot: 'product-masteritems',
        appPath: 'Product Maintenance › Product › Items Master',
        summary: 'Retire a product without losing its sales history.',
        body: `
Archiving makes an item **inactive** but keeps its historical data, so past sales and reports are not affected.

- **Archive:** In the **Action** column, click the **folder icon** on the item's row. A window shows the item's **Item Name**, **Barcode** and **Item Code** so you can check it is the right one. Click **Archive** to confirm, or **Cancel** to go back.
- **Find archived items:** Click the **⋮ (More Actions)** button at the top right and choose **Archived Items**.

> Archive instead of deleting when an item has been sold before, so your sales history stays complete.
`,
      },
      {
        id: 'product-customization',
        title: 'Product Customization',
        shot: 'product-customization',
        appPath: 'Product Maintenance › Product › Product Customization',
        summary: 'Add-ons and options, built from reusable Value Presets and Group Presets.',
        body: `
Use this page to create add-ons, options and modifications customers can choose. Setup has two parts: **Value Presets** and **Group Presets**.

### Value Presets
A Value Preset is a reusable list. Create it once and use it in as many groups as you need.

- **Example:** A Value Preset named "Sinkers" containing Boba Pearl, Grass Jelly and Egg Pudding.
- **To create one:** Click **+ Add value** to create the preset, then click **Add Item** inside it to add the options.

### Group Presets
A Group Preset is the customization flow the cashier or customer clicks through. One Group Preset can contain several "Sub Groups" in order.

- **Example:** A Group Preset called "Custom Milk Tea" with three Sub Groups: "1. Choose Size", "2. Sugar Level" and "3. Sinkers".

To build Sub Groups:

1. Click **+ Add group** to start a new flow.
2. Click the green plus (**+**) icon to add a Sub Group.
3. Fill the Sub Group:
   - **Link a Value Preset:** Use **Link Value Preset** to pull in a ready-made list (for example your "Sinkers" list).
   - **Add custom exceptions:** Click **Add Item** inside the Sub Group to add extra options next to the linked preset.

> For example, you link your "Master Sinkers" preset, but for a summer drink you add "Mango Popping Boba" directly in the Sub Group. It is available only for that drink and does not change the "Master Sinkers" preset.
`,
      },
      {
        id: 'selection-rules',
        title: 'Selection & Conditional Rules',
        shot: 'product-customization',
        appPath: 'Product Maintenance › Product › Product Customization',
        summary: 'Control how many options can be chosen, and make choices depend on each other.',
        body: `
### Selection type
When you add or edit a Sub Group, choose how customers can order from it:

- **Single:** Exactly one option. Example: Sugar Level, where they pick 0%, 50% or 100% but not two.
- **Multiple:** Several different options. Set a **Minimum Select** and **Maximum Select**. Example: "Pick 2 Free Toppings" with Max Select 2 allows Boba and Grass Jelly, but not double Boba.
- **Multiple (Repeated):** Several options, and the same option can be picked more than once, within the minimum and maximum. Example: with Max Select 3, a customer can order two Boba and one Egg Pudding.

### Additional rules
- Turn on **Is Required** so the item cannot be ordered until a choice is made (for example, forcing the cashier to ask for Sugar Level).
- Use **Premium Pricing Tiers** to add surcharges automatically based on how many premium options are chosen.

### Conditional rules
Make a choice in one group change what is available in a whole target group or a single target item.

- **Group-level rules:** Click the three-dot menu on the group header and choose **Rules**.
- **Item-level rules:** Click the item's card (it turns green), then click the purple **Rules** button in the header.

To configure a rule:

- **Trigger:** Choose the **Source Group Name** (where the customer makes the choice) and enter the **Trigger Value(s)**.
- **Action:** Choose what the target does when triggered: **Disable** (greyed out), **Hide**, or **Show** (hidden by default).
- **Save and manage:** Click **+ Add Rule**. Active rules are listed at the bottom of the window. Click the red trash icon to remove one.
`,
      },
      {
        id: 'composition',
        title: 'Composition',
        shot: 'product-composition',
        appPath: 'Product Maintenance › Product › Composition',
        summary: 'Build recipes (bills of materials) and calculate cost prices automatically.',
        body: `
Use this page to build recipes ("Compositions") for finished goods by linking them to their ingredients and packaging.

- **Overview:** The table shows each item's selling **Price** and its automatically calculated **Cost Price**.
- **Export BOM:** Click the green download icon in the **Action** column to download that item's Bill of Materials. To export all items, click the green **Bill of Materials** button at the top right.
- **Edit recipe:** Click the green pencil icon to open and change the ingredient list.

### Editing a recipe
- **Add ingredients:** Click **+ Add Composed Items**, then search and tick the raw materials you need.
- **Set quantities:** Enter the **Qty** and **Unit** needed for one serving (for example 50 Ml of Oil, 1 Pc of Regular Cup).
- **Review total cost:** Line costs update as you change quantities, and the **Total Amount** is shown at the bottom. Click **Save** to set the new Cost Price.

### Composition rules
- **Ingredient visibility:** An item appears in the ingredient list only if its **Raw Material** checkbox is on in Items Master. A raw material's cost price can only be edited in Items Master.
- **Dynamic costing:** Once an item has a composition, its Cost Price is no longer typed in Items Master. It is calculated from the cost of its ingredients.
- **System-wide update:** When you add or edit a composition, the new Cost Price is updated in both **Items Master** and **Items Template**.
`,
      },
      {
        id: 'items-template',
        title: 'Items Template',
        shot: 'product-templates',
        appPath: 'Product Maintenance › Product › Items Template',
        summary: 'Package items, prices and customizations for specific branches and terminals.',
        body: `
Items Template is where you package your items, prices and customizations and assign them to branches and terminals.

A template has one of three statuses: **SAVED** (draft), **SCHEDULED** (will activate at a set time) or **APPLIED** (live on the POS).

### Creating and scheduling a template
- **Add template:** Click **+ Add Template**.
- **Core details:** Assign the **Branches**, the **Terminal #** and a **Template Name**.
- **Scheduling:** Set an **Effectivity Date**, **End Date** and **Days of the Week**, or tick **Set as Default Template** for standard menus.

> Once a template is active, you will see a warning that **APPLIED templates cannot be scheduled**.

### Managing the item list
Click the green grid icon in the **Action** column to open a template's product list.

- **Add items:** Click **+ Add Items...**, tick the items you want, and click **Add Selected**.
- **Template-specific overrides:** Changes made here apply only to this template's branches and terminals. They do not change Items Master.
- **Individual edit:** Click the pencil icon next to an item to change it, attach **Group Presets**, or upload the image the cashier sees on the POS (JPG/PNG, max 5MB).
- **Bulk Edit:** Opens a spreadsheet-style view for fast changes to price, receipt name or category across many items.
- **Batch Customization:** Opens a grid for assigning Group Presets to many items at once.
- **Bulk Override (option measurements):** Set ingredient quantities for customization options by item size (for example 15 Ml of BBQ flavor for Large but 10 Ml for Regular).
  1. Select a customization group from the top dropdown.
  2. Click and drag across the table to select several cells.
  3. In **Selection Actions** at the bottom left, enter a **Quantity** and **Unit**, then click the green checkmark.

### Deploying to the POS
When the items, images, prices and customizations are ready, click the green **Apply** button at the top right. This immediately sends the template to the selected POS terminals.
`,
      },
      {
        id: 'inventory-items',
        title: 'Inventory Items',
        shot: 'product-inventoryitems',
        appPath: 'Product Maintenance › Product › Inventory Items',
        summary: 'Choose which raw materials each branch tracks in its inventory.',
        body: `
**Inventory Items** sets up branch-specific raw material lists. You start from a product template, pick the branches, and exclude the raw materials a branch does not stock.

### Summary cards
- **Saved Inventory Configurations:** how many branch inventory setups are active.
- **Source Product Templates:** how many master templates you can start from.
- **Active Inventory Branches:** how many branches have a custom inventory.

### Tabs
- **Saved Inventory Materials:** your saved setups, with the **Template Name**, **Assigned Branches**, **Excluded Materials** and **Terminal**. Click **Edit** on a row to change its exclusions or branches.
- **Source Templates:** the master product templates (from **Items Template**) you can build from, with their **Status**, **Available Branches** and **Terminal**.

### Set up a branch's inventory
1. Open the **Source Templates** tab (or click **Go to Source Templates** when nothing is saved yet).
2. Find the template with the search box, and click **Configure Exclusions** on its row.
3. Choose the branches, and select the raw materials to exclude for them.
4. Save. The setup then appears under **Saved Inventory Materials**.

> Use the refresh button next to the search box to reload the lists.
`,
      },
      {
        id: 'product-hotkeys',
        title: 'Product Hotkeys',
        shot: 'product-hotkeys',
        appPath: 'Product Maintenance › Product › Product Hotkeys',
        summary: 'Design the button layout cashiers tap on the POS.',
        body: `
Use this page to design the POS screen layout by arranging items into buttons, so cashiers can find and ring up items quickly.

### Hotkey Groups (main categories)
The left panel lists your main menu categories (for example "Drink" or "Food").

- **Add a group:** Click the green **+** at the top of the panel. Enter a **Group Name** and choose the **Order Type**.
- **Reorder:** Use the up and down arrows on a group (for example **Move Up**).

### Subgroup tabs (sub-menus)
When you select a group, the right panel lets you split it into tabs (for example "Milktea" and "Fruit Tea" under "Drink").

- **Add a tab:** Click **+ Add Subgroup Tab** at the top right.
- **Manage tabs:** Use the left (<) and right (>) arrows to reorder, the blue pencil to rename, and the red X to delete.

### Adding items
1. Click the dashed **+ Add Item** box in a tab to open the catalog.
2. Search by item name or barcode, or filter by **Department** and **Category**. Tick the items you want and click **Add to Hotkeys**.
3. Use the left and right arrows on each item card to reorder it, or the red trash icon to remove it.
`,
      },
    ],
  },

  // ───────────────────────────── 5. Store Maintenance
  {
    id: 'store-maintenance',
    number: '05',
    title: 'Store Maintenance',
    icon: 'store',
    intro: 'Configure each branch: hours, tax, discounts, order types, payments, POS users and devices.',
    topics: [
      {
        id: 'operating-hours',
        title: 'Operating Hours',
        shot: 'store-operatinghours',
        appPath: 'Store Maintenance › Store › Operating Hours',
        summary: 'Set daily open and close times for each branch.',
        body: `
Set the daily open and close times for each branch.

> Operating hours do not lock or close the POS. If a branch's POS is still active after closing time, staff get an alert reminding them to close the register.

- **View schedules:** The table shows each branch, its weekly schedule and its current status (for example Open).
- **Add or edit:** Click **+ Add Operating Hour**, or the green pencil icon to edit.
- **Set the time:** Choose the **Branch**, then click **+ Add Day** and set the **Day of Week**, **Open Time** and **Close Time**. You can add several days before clicking **Add**.
`,
      },
      {
        id: 'tax-settings',
        title: 'Tax Settings',
        shot: 'store-taxsettings',
        appPath: 'Store Maintenance › Store › Tax Settings',
        summary: 'Set each branch\'s tax percentage and whether VAT is inclusive or exclusive.',
        body: `
- **View settings:** The table shows each branch's **Tax Type** and **Tax Percentage**.
- **Add or edit:** Click **+ Add Tax Setting**, or the green pencil icon to edit.
- **Set the tax:** Choose the **Branch**, enter the **Tax Percentage (%)**, then choose **VAT Inclusive** or **VAT Exclusive** to control how tax is calculated on the receipt. Click **Add**.
`,
      },
      {
        id: 'discount-maintenance',
        title: 'Discount',
        shot: 'store-discount',
        appPath: 'Store Maintenance › Store › Discount',
        summary: 'Manage Senior Citizen, PWD and promotional discounts and when they apply.',
        body: `
Manage price reductions such as Senior Citizen, PWD or promotional discounts.

- **View and manage:** The table lists all active discounts and their schedules. Use **Import CSV** to upload promos in bulk.
- **Add or edit:** Click **+ Add Discount**, or the green pencil icon to edit.

### Setup details (left panel)
- **Value:** Choose the **Branch**, name the discount, and set the reduction as a **Percentage** or fixed **Amount**.
- **Classification:** Choose a **Discount Type** (for example VIP, PWD) for reporting, and make sure **Active Status** is on.

### Scheduling (right panel)
- A discount with no rules is always active.
- To limit when it can be used, click **+ Add Rule** and set **Days of the Week**, calendar **Dates**, or **Open/Close Times** (for example Mondays only, 2:00 PM to 4:00 PM).
`,
      },
      {
        id: 'order-type-maintenance',
        title: 'Order Type',
        shot: 'store-ordertype',
        appPath: 'Store Maintenance › Store › Order Type',
        summary: 'Create order channels such as Take Out or delivery apps.',
        body: `
Create and manage order channels for the POS, such as Take Out or third-party delivery apps.

- **View and manage:** The table lists your order types (for example Take Out, FOOD PANDA, Grab) with their **Branch** and **Status**.
- **Add or edit:** Click **+ Add Order Type**, or the green pencil icon to edit.

When you add or edit an order type:

- **Basic info:** Choose the **Branch(es)** and enter the **Order Type Name**.
- **Pricing rules:** Choose the calculation **Method** (**Percentage** or **Price**), then the **Price Type**.
- **Print and status options:** Set the number of **Additional Receipt** copies, turn **Service Charge** on or off, and make sure **Active Status** is green so it shows on the POS. Click **Save**.
`,
      },
      {
        id: 'gift-check',
        title: 'Gift Check, Voucher & Coupon',
        shot: 'store-giftcheck',
        appPath: 'Store Maintenance › Store › Gift Check, Voucher, & Coupon',
        summary: 'Create promo templates, then load serial numbers for redemption.',
        body: `
### Promo templates
- **View and filter:** Use the tabs (**ALL**, **Gift Check**, **Voucher**, **Coupon**). The table shows the Amount, Expiration Date and Status.
- **Add or import:** Click **+ Add Gift Check** to create a template, or **Import CSV** to upload a list.
- **Setup:** Choose the **Branch(es)** and the category (Gift Check, Voucher or Coupon). Enter the **Name** and **Amount**, set an optional **Expiration Date**, and make sure **Active Status** is green.
`,
      },
      {
        id: 'serial-numbers',
        title: 'Serial Numbers',
        shot: 'store-gc-inventory',
        appPath: 'Store Maintenance › Store › Gift Check, Voucher, & Coupon › Serial Numbers',
        summary: 'Load and track the codes that customers redeem.',
        body: `
After creating a promo template, add serial numbers so each code can be tracked and redeemed at the POS.

- **Track redemptions:** The table lists every code with its promo name, **Status** (for example AVAILABLE), who it was **Redeemed By**, and when it was **Redeemed At**.
- **Generate codes:** Click **+ Add New** at the top right.
- **Enter codes:** Choose the promo category and template, set the **Quantity**, type the **Serial Numbers**, and click **Save All**.
`,
      },
      {
        id: 'payment-method',
        title: 'Payment Method',
        shot: 'store-paymentmethod',
        appPath: 'Store Maintenance › Store › Payment Method',
        summary: 'Set up e-wallets, delivery apps and card payments for each terminal.',
        body: `
- **View and manage:** Filter with the **ALL**, **CHARGE** or **BANKS** tabs. Click **+ Add Payment Method** to add one, or **Import Payments** to upload in bulk.
- **Basic setup:** Choose the **Branch**, enter the **Terminal #** and a **Method Name**, and turn **Active Status** on.

### Payment types
- **Charge (e-wallets and apps):** Choose a provider (for example GCash, Foodpanda). You can set a **Reference Number Length** (min/max) so cashiers enter valid transaction codes.
- **Bank (cards):** Choose the **Card Type** the terminal accepts (for example Visa, Mastercard).
`,
      },
      {
        id: 'pos-users',
        title: 'POS Users & Access Level',
        shot: 'store-useraccount',
        appPath: 'Store Maintenance › Store › POS Users',
        summary: 'Create cashier and manager accounts and decide what each role can do.',
        body: `
### Access Level
Set the permissions for each role (for example Admin, Manager, Cashier) before assigning users.

- **Module access:** Choose a role in the **Access Levels** panel on the left. On the right, use the toggles to allow or block major modules such as **Sales Entry**, **Maintenance**, **Admin** or **Inventory**.
- **Detailed permissions:** Click the arrow next to a module to see its individual permissions. For example, under **Sales Entry** you can allow **Transaction Void**, **Line Item Void**, **Reprint** or **Discount Override** separately.

### User Account
- **Overview:** The table lists all staff accounts with their **Credentials** (key icon), **User Name**, **Access Level**, **Branches** and **Status**.
- **Add or edit:** Click **+ Add User**, or the green pencil icon to edit.
- **User setup:** Choose the **Access Level**, assign **Branches**, enter the **User Name** and **Password**, and turn **Status** on.
- **Check credentials:** Click the yellow key icon to see that user's current username and password.
`,
      },
      {
        id: 'pos-status',
        title: 'POS Status',
        shot: 'store-posstatus',
        appPath: 'Store Maintenance › Store › POS Status',
        summary: 'Check which terminals are online and see their recent activity.',
        body: `
Monitor the connection and activity of all your POS terminals in real time.

- **Status dashboard:** Cards show **TOTAL TERMINALS** and how many are **ONLINE** or **OFFLINE**. Filter by branch, or use **STATUS FILTER** to show only online or offline machines.
- **Terminal table:** Lists each machine's Branch, Terminal No., **POS Version**, Status, **Last ping** and the time of its most **Recent transaction**.
- **Ping:** To check whether a machine is connected, click the green refresh icon in the **Ping** column, or **Ping All Terminals** at the top right.
- **Logs and history** (Logs column):
  - **Receipt Detail (document icon):** Opens a copy of the terminal's latest sales invoice, which you can **Print** or **Download**.
  - **Activity Logs (list icon):** Opens **Terminal Activity Details** with the machine's full history (such as automatic "HEARTBEAT" logs).
`,
      },
      {
        id: 'pos-settings',
        title: 'POS / Device Settings',
        shot: 'store-settings',
        appPath: 'Store Maintenance › Store › POS Settings',
        summary: 'Configure each terminal, and get emails when terminals go offline.',
        body: `
Configure how each POS terminal behaves.

### Notify When Offline
Click the button at the top right to set up email alerts for disconnected terminals.

- **Default settings:** Set how often to alert (for example **Notify Every 1 Hour**) and the primary and CC email receivers.
- **Branch-specific settings:** Enter different addresses next to a branch to override the defaults for that location.
- **Save:** Click **Save Changes**.

### Device settings
Filter by branch or search by ID, then click a terminal's card (it shows online/offline status) to open its settings.

- **Inventory:** Turn on **Hard Stock Limit** to strictly enforce stock counts, or **Show Stock Warning** for low-stock alerts.
- **Payment:** Turn on **Round Up Cash Payment Amount** to round cash payments up to the next whole number.
- **Void:** Set how many hours after a sale users can void it, in **Allow void within**.
- **About:** See the terminal's build number and read the **Update Log** for recent changes.
`,
      },
      {
        id: 'receipt-printing',
        title: 'Receipt Printing',
        shot: 'store-receipt',
        appPath: 'Store Maintenance › Store › Receipt Printing',
        summary: 'Find, download and reprint past receipts.',
        body: `
Find, download and reprint past receipts.

- **View and bulk actions:** Click the green **Transactions** link next to a branch to see its history.
  - **EJ Files:** Creates a ZIP file of the transactions to download.
  - **Batch Print:** Opens the print menu to print all EJ files.
- **Receipt details:** Click the green eye icon next to a transaction to view the full sales invoice, including items and VAT.
- **Download or print one receipt:** In the receipt view, click **Download** to save it, or **Print** to print one copy.
`,
      },
      {
        id: 'void-reason',
        title: 'Void Reason',
        shot: 'store-voidreason',
        appPath: 'Store Maintenance › Store › Void Reason',
        summary: 'Standard reasons for voids, and whether voided items return to stock.',
        body: `
Set up standard reasons for cancelled transactions and decide how they affect inventory.

- **View and manage:** The table lists all void reasons (for example "Customer Changed Mind"), their **Status**, and whether they **Return to Stock**. Use the search bar to find one.
- **Add or edit:** Click **+ Add Void Reason**, or the green pencil icon to edit.
- **Setup:** Type the explanation in **Reason**. Turn on **Return Stock** if voided items should be added back to inventory. Click **Add Void Reason**.
`,
      },
      {
        id: 'audit-logs',
        title: 'Audit Logs',
        shot: 'store-logs',
        appPath: 'Store Maintenance › Store › Audit Logs',
        summary: 'See who did what, and when, across your POS network.',
        body: `
Track user activity and system events for security and accountability.

- **View options:** Use the toggle at the top right to switch between a **Timeline** and a **Table**.
- **Filters and search:** Filter by **Branch**, **Module**, **User** or **Date Range**, or use **Search Logs** for keywords.
- **Log details:** Each entry shows the date and time, the user (for example Admin), the area of the system (for example System, Sales Inquiry), and what was done (for example "User logged into the system").
`,
      },
      {
        id: 'database-backup',
        title: 'Database Backup',
        shot: 'database',
        appPath: 'Store Maintenance › Database Backup',
        summary: 'Create, download and restore backups of your system data.',
        body: `
Monitor, create and manage secure copies of your data to prevent data loss.

- **Status overview:** Cards show the number of **SUCCESS**, **RUNNING** and **FAILED** backups.
- **Create a backup:** In the **Backup Control Panel**, choose the **Target Source** and click **TRIGGER DB BACKUP**.
- **Backup history:** The history table lists each backup's Date, encrypted Source file name, Status and **Encryption** (for example AES-256).
- **Actions:** Use the buttons in the last column to **Download** a copy, or **Restore** to return your data to that point in time.
- **Activity feed:** The **Backup & Download History** panel on the right lists every backup and download.

> **Restore** replaces your current data with the backup. Only use it when you are sure.
`,
      },
    ],
  },

  // ───────────────────────────── 6. Warehouse Inventory
  {
    id: 'warehouse-inventory',
    number: '06',
    title: 'Warehouse Inventory',
    icon: 'warehouse',
    intro: 'Receive stock, send it to branches, count it, and track every movement.',
    topics: [
      {
        id: 'incoming-purpose',
        title: 'Incoming Purpose',
        shot: 'inventory-incomingpurpose',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Incoming Purpose',
        summary: 'Reasons stock comes into the warehouse.',
        body: `
Incoming purposes are the reasons new stock is received into the warehouse.

- **To create one:** Click **+ Add Purpose** and enter a **Purpose Description** (for example "Supplier Delivery" or "Warehouse Restock").
`,
      },
      {
        id: 'outgoing-purpose',
        title: 'Outgoing Purpose',
        shot: 'inventory-outgoingpurpose',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Outgoing Purpose',
        summary: 'Reasons stock leaves the warehouse, and whether it needs a destination.',
        body: `
Outgoing purposes are the reasons stock leaves the warehouse or is deducted from the system.

To create one, click **+ Add Purpose** and set:

- **Purpose Description:** The reason (for example "Restock Store" or "Wastage").
- **Requires Branch Destination:**
  - Turn it **on** if the stock moves to another location that must receive it (for example sending cups to a branch).
  - Turn it **off** if the stock simply leaves the system (for example expired goods or spills).
`,
      },
      {
        id: 'suppliers',
        title: 'Suppliers',
        shot: 'inventory-suppliers',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Suppliers',
        summary: 'The vendors and internal sources that supply your stock.',
        body: `
The **Manage Suppliers** page lists the vendors, distributors or internal sources (such as a main warehouse) that supply your stock.

- **Add a supplier:** Click **+ Add Supplier**.
- **Manage existing:** Click the green pencil icon to edit, or **Import Supplier** to upload a list.
`,
      },
      {
        id: 'incoming-inventory',
        title: 'Incoming Inventory',
        shot: 'inventory-incominginventory',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Incoming Inventory',
        summary: 'Record deliveries to update warehouse stock and costs.',
        body: `
Record deliveries to update warehouse quantities and track supplier costs.

### Transaction details
- **Purpose\\*** and **Supplier\\***: Choose the reason for the delivery and the vendor.
- **Outgoing #** and **Remarks:** Optional. Link a purchase order or add delivery notes.

### Update Average Costing
This toggle at the top right controls inventory valuation:

- **On (green):** Recalculates the cost price of incoming items and updates it everywhere: Items Master, Items Template and all finished-good compositions.
- **Off:** Updates quantities without changing cost prices. Useful for free samples or promotional items.

### Receiving items
Search for items in the middle dropdown to add them to the grid, then enter:

- **Cost Price**, **Qty** and **Unit:** The cost per unit and the amount received.
- **Expiry Date:** For perishable goods.
`,
      },
      {
        id: 'stock-request',
        title: 'Stock Request & Outgoing',
        shot: 'inventory-stockrequestmanagement',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Stock Request',
        summary: 'Approve branch requests and send the stock out.',
        body: `
This covers stock leaving the warehouse, from the branch's request to dispatch.

### Reviewing requests
- The table lists all requests with their **Status** (for example PENDING), Ref No, Date, Branch, User and Remarks.
- Open a request (for example REQ_001) to see the items, **Qty Requested**, Unit, Price and Amount.

### Approving or denying
1. Open the **Action** dropdown at the left of the request row.
2. Choose **Approve** or **Deny**.

### Sending stock with Outgoing Inventory
After a request is approved, dispatch it on the **Outgoing Inventory** page:

1. Fill in the **Purpose**, **Branch Destination** and **Supplier**.
2. Open **Stock Request (Optional)** at the top right and choose the approved reference number.
3. The grid fills in automatically with the requested items and quantities.
4. Review the grid and click **Submit**.
`,
      },
      {
        id: 'outgoing-status',
        title: 'Outgoing Status',
        shot: 'inventory-outgoingstatusmanagement',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Outgoing Status',
        summary: 'Track deliveries to branches and resolve missing items.',
        body: `
After you submit an outgoing transaction, it appears on **Outgoing Status Management** with the status **PREPARING**.

### Updating the delivery status
Use the **Action** dropdown to move the delivery along:

- **FOR DELIVERY:** The warehouse is waiting for a rider or driver.
- **IN TRANSIT:** The items are on the way. The receiving branch can see the delivery only from this point.
- **CANCEL:** The delivery is cancelled before it leaves the warehouse.

Other actions:

- **View details:** Click the green box icon to see the items in the batch.
- **Print delivery receipt:** Click the green download arrow to create a PDF delivery receipt for the driver and branch to sign.

### Branch receiving
When the delivery arrives, the branch records it (only possible once the status is **IN TRANSIT**) as one of:

- **RECEIVED:** Everything arrived as expected. The transaction is complete.
- **RECEIVED_W_DISC:** The delivery arrived with a discrepancy (for example 5 expected, 3 received).

### Resolving discrepancies (warehouse)
1. Find the flagged transaction and click the checkmark icon to open **Variance Resolution**.
2. Review the **Expected vs. Received** grid.
3. In **Select Action** next to the missing item, choose:
   - **Fulfill Variance:** You found the missing items. A new outgoing delivery is created to send them, and warehouse stock is adjusted.
   - **Cancel Shortage:** The items are lost. They are written off, the original delivery amount is adjusted, and the branch can make a new request later.
`,
      },
      {
        id: 'physical-count',
        title: 'Physical Count Entry',
        shot: 'inventory-warehousepcount',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Physical Count Entry',
        summary: 'Count your stock and correct the system quantities.',
        body: `
Record and post physical counts so system quantities match the stock actually in the warehouse.

### Sessions
- Use the status tabs: **All**, **Draft**, **Posted**, **Cancelled** and **Archived**.
- To start a count, click **+ New PCount Session** (or **+ Create First Session** the first time).
- Tick sessions in the list to show bulk actions such as the yellow **Archive** button.

### Counting (Draft)
- Enter the actual on-hand quantities in the **Physical Count** column.
- The summary at the top updates live: **Total Items**, **Entered**, **With Variance**, **Over (Income)** and **Short (Outgoing)**.
- Find items with **Search**, the **Department**, **Category** and **Area** filters, or the green **Variance Only** toggle.

### Saving, cancelling and posting
- **Save Draft:** Saves your entries so you can come back later.
- **Cancel Session:** Abandons the count and marks it **CANCELLED**.
- **Post Session:** Commits the count. Stock is adjusted.

### Reviewing posted counts
Posted sessions are marked **POSTED** and open as a read-only record, with overages in green and shortages in red.
`,
      },
      {
        id: 'stock-report',
        title: 'Stock Report',
        shot: 'inventory-stockreport',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Stock Report',
        summary: 'Current warehouse stock, value, and delivery batches.',
        body: `
A real-time view of warehouse stock levels, values and delivery history.

### Highlights
- **Highest and Lowest Stock:** Banners show your most plentiful item (for example Mineral Water) and the most depleted one (for example Chicken Fries).
- **Total Quantity:** The total count of items. Open the dropdown in this card for a **Detailed Breakdown** by unit (for example the total of "Pc" units).
- **Total Amount:** The total value of current stock.
- **Items Count:** The number of different products in the report.

### Batch history
The table lists each product with its Stock, Unit, Cost and Amount. One item's stock often comes from several deliveries:

- **Expand a row:** Click the green arrow (>) next to the Barcode.
- **Review batches:** Each batch shows its Amount, **Age**, **Date Received** and **Supplier** (for example Warehouse). This helps you track how old your stock is and when it arrived.
`,
      },
      {
        id: 'stock-movement',
        title: 'Stock Movement Report',
        shot: 'inventory-stockmovementreport',
        appPath: 'Inventory Maintenance › Warehouse Inventory › Stock Movement',
        summary: 'A ledger of every change to warehouse stock.',
        body: `
This report is a history of every change to warehouse stock. Use the three tabs at the top: **Reference No**, **Movement Type** and **Product**.

### By Reference No (default)
- Lists transactions by reference number.
- Click the green box icon to open **Stock Movement Details**, which shows **Qty Change** (green for additions, red for deductions), **Qty Before** and **Qty After**.

### By Movement Type
- Choose a direction: **INCOMING**, **OUTGOING** or **ADJUSTMENT +/-**.
- Then filter by **Purpose**, for example only outgoing "Wastage", incoming "Restock", or "Warehouse PCount Adjustment".

### By Product
- Search for a product to see **Total Incoming**, **Total Outgoing** and **Current Stock**.
- The table lists every transaction that added (+, green) or removed (−, red) stock for that item.
`,
      },
    ],
  },

  // ───────────────────────────── 7. Store Inventory
  {
    id: 'store-inventory',
    number: '07',
    title: 'Store Inventory',
    icon: 'shelf',
    intro: 'Check stock levels at each branch, and analyze ingredient usage and demand.',
    topics: [
      {
        id: 'store-inventory-report',
        title: 'Store Inventory Report',
        shot: 'inventory-storeinventory',
        appPath: 'Inventory Maintenance › Store Inventory',
        summary: 'Stock levels, alerts and movements for one branch.',
        body: `
### Branch selection and sync status
- **Branch selector:** Choose the branch in the dropdown at the top left.
- **Sync status:** See whether the branch's POS is **Online** or **Offline** and when it last connected. Click **Manual Sync** at the top right to refresh.

### Overview and alerts
- **Warning cards:** Show items at **Minimum Level**, **Low Stock** or **No Stock**.
- **Alert lists:** Click a card to see all the items in that group (for example, **No Stock** lists every item at zero), so you know what to replenish.
- **Sidebar summary:** The right panel shows **Total SKUs**, **Low Stock** and **No Stock** counts.

### Stock tracking
- **Inventory table:** Lists all products. Quantities are color-coded: **green** above the minimum, **yellow** at the minimum, and **red** below the minimum, at zero, or negative.
- **Item movements:** Click an item to see its **Stock Movements**, with the date, time and quantity change (for example −1.00 pcs) behind its current stock at that branch.
`,
      },
      {
        id: 'bom-report',
        title: 'BOM Report',
        shot: 'inventory-bomreport',
        appPath: 'Inventory Maintenance › Store Inventory › BOM Report',
        summary: 'Raw materials that sales should have used, compared with what was actually used.',
        body: `
The **Inventory Reflection in BOM** report tracks raw material consumption based on your finished goods sales and their recipes (bill of materials, set up in **Composition**).

### Summary cards
- **Finished Goods Sold:** how many finished products were sold.
- **Total Target Consumption:** the raw materials those sales should have used, according to their recipes.
- **Actual Physical Usage:** the raw materials actually used.
- **Unaccounted Variance:** the difference, as a quantity and a percentage. A large variance can point to waste, spills, wrong recipes or unrecorded movements.

### Use the report
1. Choose the branch in **Branch Selector**.
2. Set the dates in **Select Date Range**.
3. Search by finished product, barcode or material, and use the view and filter buttons next to the search box.
4. Review the **Bill of Materials (BOM) Consumption Table**: **Barcode**, **Finished Product**, **Category**, **Qty Sold**, **Cost Price** and **Status**.
5. Click **Export Excel** to download it.
`,
      },
      {
        id: 'stock-demand',
        title: 'Stock Demand',
        shot: 'inventory-stock-demand',
        appPath: 'Inventory Maintenance › Store Inventory › Stock Demand',
        summary: 'How many days your stock will last, and which items need reordering.',
        body: `
**Stock Coverage & Demand Intelligence** tracks how fast each item is used and how many days your current stock will last, and warns you before you run low.

### Key terms
- **ADU (Average Daily Usage):** total consumption divided by the number of active selling days.
- **Coverage:** how many days the current stock will last at the current ADU.
- **Buffer Policy (User):** the movement class you set for an item (**FAST**, **MEDIUM** or **SLOW**) and its target days, for example **FAST (7d)**. It decides when **Low Coverage** is triggered.
- **Actual Velocity (System):** the movement class the system calculates from real sales. If it differs from your Buffer Policy, the policy may need changing.

### Summary cards
- **Total Monitored SKUs:** items being tracked.
- **Low Coverage Alerts:** items whose coverage is at or below their target. These need reordering.
- **Healthy Coverage:** items with more coverage than their target.
- **Zero Sales / New SKUs:** items with no recent sales, or too new to have a usage history.

### Find items
- Filter by **Branch**, **Classification** and **Status**, or search by name, SKU or category. Click **Reset** to clear the filters.
- **Velocity Drift:** shows only items whose Buffer Policy does not match their Actual Velocity.

### The table
Each row shows the product and SKU, branch, **Buffer Policy**, **Actual Velocity**, **ADU**, **Current Stock**, **Coverage** and **Status** (**Low Coverage**, **Healthy**, **No Recent Sales** or **Insufficient History**).

In the **Actions** column:
- **Info icon:** view the ADU breakdown and consumption.
- **Tag icon:** reclassify the item's movement category.

### Targets & Velocity
Click **Targets & Velocity** to set, for each tier (**FAST**, **MEDIUM**, **SLOW**):

- **Buffer Target (days):** coverage at or below this triggers a Low Coverage alert (for example 7, 14 and 30 days).
- **Actual Velocity Cutoff (ADU):** the daily usage at which the system classifies an item as FAST or MEDIUM (for example FAST at 15 or more per day, MEDIUM at 3 or more, SLOW below 3).

Click **Save Settings** to apply.

### Bulk Classifier
Click **Bulk Classifier** to set many items' Buffer Policy at once:

- Choose the **Scope Branch**.
- Drag product cards between the **FAST**, **MEDIUM** and **SLOW** columns, or use the **F**, **M** and **S** buttons on a card. To move several at once, tick them and use a column's assign button.
- **Reset Board** discards your changes. Click **Save & Apply All Changes** to save.

### Other buttons
- **Export CSV:** download the table.
- **Refresh:** recalculate with the latest data.
`,
      },
      {
        id: 'theoretical-vs-actual',
        title: 'Theoretical vs Actual Usage',
        shot: 'inventory-variance',
        appPath: 'Inventory Maintenance › Store Inventory › Theo. Usage Vs Actual Usage',
        summary: 'Reconcile what you should have used against what you actually used, item by item.',
        body: `
**Theoretical Usage Vs Actual Usage** reconciles your physical inventory against what your sales say you should have used, and shows the variance for each item.

### Run the report
1. Choose the **Branch**.
2. Choose a **Period** (for example **This Year**) or set a **Date Range**.
3. Click **Apply**.
4. Search by item name or barcode. Click **Export Excel** to download.

### Read the columns
- **Beginning Inventory:** stock at the start of the period.
- **Delivery In**, **Transfer In** and **Transfer Out:** stock received, moved in from other locations, and moved out.
- **Total Stocks:** the stock available during the period.
- **Ending Inventory:** the stock counted at the end.
- **Actual Usage:** what was really used, worked out from the counts.
- **Theoretical Usage:** what should have been used, based on sales and recipes.
- **Theoretical Ending Inventory:** what the ending stock should be if usage matched the recipes.
- **Total Variance:** the difference between theoretical and actual. Investigate large variances for waste, spills, theft or recipe errors.

> Accurate results depend on up-to-date recipes in **Composition** and regular **physical counts**.
`,
      },
    ],
  },

  // ───────────────────────────── 8. Web Maintenance
  {
    id: 'web-maintenance',
    number: '08',
    title: 'Web Maintenance',
    icon: 'globe',
    intro: 'Company-level setup: branches, groups, web users, permissions, sync tokens and data tools. Available to Company Admins only.',
    topics: [
      {
        id: 'company',
        title: 'Company',
        shot: 'web-company',
        appPath: 'Web Maintenance › Web › Company',
        summary: 'View and rename your company.',
        body: `
- **Overview:** The table shows your **ID**, **Company Code** and **Company Name**.

> You cannot add companies here. They are set up by the KwikPOS Live team.

- **Edit:** Click the green pencil icon to change the company name.
- **What you can change:** Only **Company Name**. The **Company Code** is locked. Click **Save Changes**.
`,
      },
      {
        id: 'branch',
        title: 'Branch',
        shot: 'web-branch',
        appPath: 'Web Maintenance › Web › Branch',
        summary: 'Add stores and set their location.',
        body: `
- **View and import:** The table lists all branches and their locations. Use the search bar, or **Import Branches** to upload several at once.
- **Add or edit:** Click **+ Add Branch**, or the green pencil icon to edit.
- **Setup:** Choose the **Company** and enter the **Branch Code**, **Branch Name** and **Store Name**. Set the location with the **Country**, **Island**, **Region**, **Government** and **City** dropdowns.

### Field rules
- **Branch Code:** Required. Letters and numbers only.
- **Branch Name:** Required. Must contain at least one letter. The only symbols allowed are \`-\`, \`(\` and \`)\`.
- **Store Name:** The display name for the location.
`,
      },
      {
        id: 'group',
        title: 'Group',
        shot: 'web-group',
        appPath: 'Web Maintenance › Web › Group',
        summary: 'Group branches together for easier management and reporting.',
        body: `
- **View and manage:** The table lists each group's **Company**, **Code**, **Name**, **Description** and assigned **Branches** (blue tags).
- **Add or edit:** Click **+ Add Group**, or the green pencil icon to edit.
- **Setup:** Choose the **Company** and enter a unique **Group Code** and **Group Name**, plus an optional **Description**. Choose the stores in **Assign Branches** and click **Save**.
`,
      },
      {
        id: 'collection',
        title: 'Collection',
        shot: 'web-collection',
        appPath: 'Web Maintenance › Web › Collection',
        summary: 'Combine groups into larger collections, such as regions.',
        body: `
Collections combine your branch groups into larger sets, such as regions.

- **View and manage:** The table lists each collection and its **Groups** (blue tags).
- **Add or edit:** Click **+ Add Collection**, or the green pencil icon to edit.
- **Setup:** Choose the **Company**, enter the **Collection Code** and **Collection Name**, choose groups in **Assign Groups**, and click **Save**.
`,
      },
      {
        id: 'user-account',
        title: 'User Account',
        shot: 'web-createaccount',
        appPath: 'Web Maintenance › Web › User Account',
        summary: 'Create web dashboard users and choose their role.',
        body: `
Create and manage web dashboard access for your team.

- **View and manage:** The table lists each user's **Username**, **Email**, **Role** and locations. Click **+ Add User** to create one. Use the green pencil icon to edit, or the green lock icon to change a password.
- **Change password:** In the lock window, enter the **New Password**, repeat it in **Confirm Password**, and click **Save**.
- **Basic setup:** Enter a **Username**, **Email** and initial **Password**, then choose the **Company** and **Postype**.

### Roles
The required fields change with the role you pick:

- **Company Admin:** Full access to all branches, groups and collections. No access level or location needed.
- **Regional Manager:** Assign **Collections** and a **Permission / Access Level**.
- **Area Manager:** Assign **Groups** and a **Permission / Access Level**.
- **User:** Standard staff. Assign a **Permission / Access Level** and a **Branch**.
`,
      },
      {
        id: 'permissions',
        title: 'Permissions',
        shot: 'web-permissions',
        appPath: 'Web Maintenance › Web › Permissions',
        summary: 'Custom access levels that control which web modules users can open.',
        body: `
Create access levels that control which modules and features your staff can use.

- **Select or create:** The left panel lists existing templates. Click **+** to create one, or select one to edit it on the right.
- **Basic settings:** Rename the template, turn **Active** on or off, or delete it with the red trash icon.

> You can only edit or delete permission templates that you created.

- **Module access:** Use the main toggles to allow or block areas such as **Dashboards**, **Sales** or **Product Maintenance**. Click the arrow next to a module for more detailed options.
- **Save:** Click the green **Save** button at the bottom right.
`,
      },
      {
        id: 'sync-api-token',
        title: 'Sync API Token',
        shot: 'web-apitoken',
        appPath: 'Web Maintenance › Web › Sync API Token',
        summary: 'Keys that let POS terminals sync with KwikPOS Live.',
        body: `
Create the keys that let your POS terminals sync data with the KwikPOS Live dashboard in both directions.

- **View and manage:** The table lists each token with its **Company Code**, **Branch Code** and **Terminal No.** The token is partly hidden. Click the eye icon to show it, or the copy icon to copy it.
- **Generate a token:** Click **Generate Token** at the top right. Choose the **Company** and **Branch**, enter the **Terminal No**, and click **Generate**.
- **Using it:** Enter the token on the POS machine so it can identify itself and sync with the KwikPOS Live server.

> Treat tokens like passwords. Don't share them outside your team.
`,
      },
      {
        id: 'task-report-log',
        title: 'Task Report Log',
        shot: 'web-taskreport',
        appPath: 'Web Maintenance › Web › Task Report Log',
        summary: 'Sync results and technical logs for your terminals.',
        body: `
Monitor system tasks, sync status and technical logs across your terminals.

- **View and filter:** The table lists tasks with their **Company**, **Branch**, **Terminal No.**, **Task ID**, **Operation**, **Status** and processing time. Use the top bar to search, filter by branch, or set a date range.
- **Task details:** Click the green arrow at the left of a row to expand it. You will see **Notes** on whether the sync succeeded, and a table of log entries with their **Entity ID** and **Error Detail**.
- **Data inspection:** In the expanded panel, click **<> View METADATA** to see the technical payload, or the pop-out icon in **Row Data** to see a log entry's raw data.
`,
      },
      {
        id: 'location',
        title: 'Location',
        shot: 'web-location',
        appPath: 'Web Maintenance › Web › Location',
        summary: 'The country, region and city lists used for branch addresses.',
        body: `
Manage the location lists used for branch addresses.

- **View location data:** Tables list **Countries**, **Islands**, **Regions** and **Governments**. These are pre-loaded and cannot be edited.
- **Add cities:** The only change you can make here is adding cities. In **Manage Cities**, click **+ Add City** at the top right.
`,
      },
      {
        id: 'zap-maintenance',
        title: 'ZAP Maintenance & Logs',
        shot: 'web-zapmaintenance',
        appPath: 'Web Maintenance › Web › Zap Maintenance',
        summary: 'Clear sales, store count or warehouse records, with a full audit log.',
        body: `
> A ZAP permanently affects the live database and **cannot be undone** from the application. Make sure you have a recent backup first.

### Zap types
- **Sales & Store Inventory Zaps:** Soft-delete transaction records or store physical counts for a **Branch**, **Terminal** and **Date Range**.
- **Warehouse Zap:** A company-wide reset that sets all stock balances to zero and soft-deletes all warehouse records. Only needs a **Company**.

### Running a zap
1. Enter the required **Justification / Reason**.
2. Click **Execute Zap Operation**.
3. A warning window lists the records affected. Read it, tick the acknowledgements, and type \`I AGREE\` to unlock **Execute Soft-Delete**.

### Zap Audit Logs
A complete history of every zap. Use the dropdowns at the top to filter.

- **Source / Origin filter:** See where the zap was started:
  - **POS Terminal Device:** From the POS application at the store.
  - **Web Console:** From the Zap Maintenance page on the web dashboard.
`,
      },
    ],
  },

  // ───────────────────────────── 9. User Preferences
  {
    id: 'preferences',
    number: '09',
    title: 'Preferences & Extras',
    icon: 'sliders',
    intro: 'Sync status, notification insights, and personalizing your workspace.',
    topics: [
      {
        id: 'sync-status',
        title: 'Sync Status',
        shot: 'dashboard-sales',
        appPath: 'Every page › top right',
        summary: 'See when your branches last synced.',
        body: `
Check the **Last Sync** indicator at the top right of every page. It shows the date, time and branch of the most recent successful sync.
`,
      },
      {
        id: 'notification-insights',
        title: 'Notification Insights',
        shot: 'dashboard-sales',
        appPath: 'Bell icon › top right',
        summary: 'Weekly trends, a daily forecast, and yesterday\'s best and worst sellers.',
        body: `
Summary cards at the top of your view give you quick insights:

- **Weekly Insights:** Sales change compared with the previous seven days for a location (for example +13.2%).
- **Daily Sales Forecast:** A projection for the next trading day, with the 60-day trend direction and today's forecast percentage.
- **Yesterday's Best and Least Selling Items:** Best sellers in orange and least sellers in grey.
`,
      },
      {
        id: 'styling-filters',
        title: 'Styling & Dashboard Filters',
        shot: 'dashboard-sales',
        appPath: 'Gear icon › right edge',
        summary: 'Change colors, menu style and which dashboard widgets you see.',
        body: `
Open the side panel (gear icon on the right edge) to adjust your layout and choose which dashboard sections appear.

- **Visual styling:** Switch between **Light** and **Dark** color schemes, choose a theme color, change the app size, and pick a **Menu Type** (Static, Overlay, Slim, Slim +, Reveal or Drawer).
- **Dashboard filters:** Show or hide widgets such as Net Sales Summary, Branch Sales Comparison, Item Ranking, Payment Methods, Revenue Share and Average Daily Sales, and set your preferred quick **Date Range**.

> Changes are temporary until you click **Save Preferences**. If you leave the page or log out without saving, the dashboard returns to its default settings.
`,
      },
    ],
  },
];

export interface FlatTopic extends Topic {
  chapter: Chapter;
  index: number;
}

export const FLAT_TOPICS: FlatTopic[] = CHAPTERS.flatMap(chapter =>
  chapter.topics.map(t => ({ ...t, chapter, index: 0 })),
).map((t, index) => ({ ...t, index }));

export function findTopic(chapterId: string, topicId: string): FlatTopic | undefined {
  return FLAT_TOPICS.find(t => t.chapter.id === chapterId && t.id === topicId);
}

export const SUPPORT_EMAIL = 'helpdesk@oneclicktech.ph';
