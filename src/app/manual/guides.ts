// Step-by-step guides. Each marker becomes a numbered circle on the screenshot
// and a matching numbered step in the manual.
// Used by the site AND by tools/guides.mjs (Node runs this file directly),
// so keep to erasable TypeScript syntax (types/interfaces only).

export type Target =
  | { button: string }        // a button on the page, matched by its text
  | { field: string }         // a form field inside the open dialog, matched by its label
  | { dialogButton: string }  // a button inside the open dialog
  | { text: string }          // any element in the dialog whose text matches
  | { selector: string; nth?: number }; // CSS selector inside the dialog (or page)

export interface Marker {
  target: Target;
  text: string;
}

export interface GuideShot {
  /** Button to click first, to open a form. Only "Add/New/Create" buttons are allowed. */
  open?: string;
  /** Read-only view switches to click after opening (drill-down links, form tabs). */
  view?: { text?: string; selector?: string }[];
  /** KwikPOS Live route for this shot, if different from the guide's. */
  route?: string;
  /** Limit targets to the card containing this heading. */
  scope?: string;
  /** Crop the screenshot to the open dialog. */
  crop?: 'dialog';
  markers: Marker[];
}

export interface Guide {
  id: string;
  title: string;
  /** Topic the guide is shown on: [chapterId, topicId]. */
  topic: [string, string];
  /** KwikPOS Live route, e.g. "product/department". */
  route: string;
  /** Where to go before step 1. */
  navigate: string;
  shots: GuideShot[];
  /** Optional closing tip. */
  tip?: string;
}

const f = (field: string, text: string): Marker => ({ target: { field }, text });
const sel = (selector: string, text: string, nth?: number): Marker => ({ target: { selector, nth }, text });
const t = (text: string, txt: string): Marker => ({ target: { text }, text: txt });
const b = (button: string, text: string): Marker => ({ target: { button }, text });
/** The report filter panel, shared by every sales report. */
const FILTER: Marker[] = [
  sel('p-multiselect', 'Choose the branch(es), or leave empty for all.', 2),
  sel('p-dropdown', 'Choose the date range (for example **This Year**).'),
  b('Apply', 'Click **Apply**.'),
];
const save = (label: string, what: string): Marker => ({ target: { dialogButton: label }, text: `Click **${label}** to save the ${what}.` });

/** The common pattern: click "+ Add …" on the list page, then fill in the form. */
function formGuide(g: {
  id: string; title: string; topic: [string, string]; route: string; navigate: string;
  add: string; fields: Marker[]; tip?: string;
}): Guide {
  return {
    id: g.id, title: g.title, topic: g.topic, route: g.route, navigate: g.navigate, tip: g.tip,
    shots: [
      { markers: [{ target: { button: g.add }, text: `Click **+ ${g.add}**.` }] },
      { open: g.add, crop: 'dialog', markers: g.fields },
    ],
  };
}

export const GUIDES: Guide[] = [
  // ── Dashboard
  {
    id: 'filter-dashboard',
    title: 'Filter the dashboard',
    topic: ['dashboard', 'filter-panel'],
    route: 'dashboard-sales',
    navigate: 'Dashboards › Sales Analytics',
    shots: [{
      markers: [
        sel('p-multiselect', 'Optional: choose a **Collection**, **Group** or specific **Branch(es)**. Leave them empty to include all branches.', 2),
        sel('p-dropdown', 'Choose a date preset, for example **This Year**.', 1),
        sel('p-calendar', 'Or click the calendar to pick a custom date range.'),
        { target: { button: 'Apply' }, text: 'Click **Apply** to update the dashboard.' },
        { target: { button: 'Clear' }, text: 'Click **Clear** any time to go back to the default view (all branches, last 7 days).' },
      ],
    }],
    tip: 'Your branch selection carries over when you open other report pages.',
  },

  // ── Email Notification
  {
    id: 'schedule-email-report',
    title: 'Schedule a report email',
    topic: ['email-notification', 'notification-settings'],
    route: 'notification/notificationsettings',
    navigate: 'Email Notification › Notification Settings',
    shots: [{
      markers: [
        sel('input[type=email]', 'Enter the main recipient in **Primary Email**.'),
        sel('input[placeholder="Add email(s)"]', 'Optional: add **CC Emails**. Press **Enter** after each address.'),
        sel('p-calendar', 'Set the delivery time in **Set Time**.'),
        sel('p-selectbutton', 'Choose the **Report Format**: PDF or Excel.', 0),
        sel('p-multiselect', 'Choose the reports to send in **Reports Selection**.', 0),
        sel('p-selectbutton', 'Choose how much data each email covers: **Daily**, **Weekly** or **Monthly**.', 1),
        sel('p-multiselect', 'Choose the **Branches** to include.', 1),
        { target: { dialogButton: 'Save Changes' }, text: 'Make sure **Enable** is on, then click **Save Changes**.' },
      ],
    }],
  },

  // ── Product Maintenance
  formGuide({
    id: 'create-department', title: 'Create a department', topic: ['product-maintenance', 'department'],
    route: 'product/department', navigate: 'Product Maintenance › Product › Department', add: 'Add Department',
    fields: [
      f('Department Code', 'Enter a unique number in **Department Code**.'),
      f('Department Description', 'Enter the department name in **Department Description** (for example "Beverage").'),
      save('Add', 'department'),
    ],
    tip: 'The **Company** field is filled in for you from your login.',
  }),
  formGuide({
    id: 'create-category', title: 'Create a category', topic: ['product-maintenance', 'category'],
    route: 'product/category', navigate: 'Product Maintenance › Product › Category', add: 'Add Category',
    fields: [
      f('Category Code', 'Enter a unique number in **Category Code**.'),
      f('Category Description', 'Enter the category name in **Category Description** (for example "French Fries").'),
      f('Department', 'Choose the parent **Department**.'),
      save('Add', 'category'),
    ],
    tip: 'Create the department first. A category must belong to an existing department.',
  }),
  formGuide({
    id: 'create-item-unit', title: 'Create an item unit', topic: ['product-maintenance', 'item-unit'],
    route: 'product/unit', navigate: 'Product Maintenance › Product › Unit', add: 'Add Item Unit',
    fields: [
      f('Unit Description', 'Enter the unit name in **Unit Description** (for example "Kg").'),
      sel('p-selectbutton', 'Choose the **Measurement Category**: Grams, Pcs or Ml.'),
      f('Unit Conversion', 'Set the **Unit Conversion**. For a base unit leave **1.0** and choose **None**. For a larger unit enter how many base units it holds (Kg: **1000** grams).'),
      sel('p-dropdown', 'Choose the base unit it converts to (or **None**).'),
      f('Active Status', 'Make sure **Active Status** is on.'),
      save('Save', 'unit'),
    ],
  }),
  formGuide({
    id: 'create-storage-area', title: 'Add a storage area', topic: ['product-maintenance', 'storage-area'],
    route: 'product/storagearea', navigate: 'Product Maintenance › Product › Storage Area', add: 'Add Storage Area',
    fields: [
      f('Area Code', 'Enter a unique **Area Code** (for example 01).'),
      f('Area Name', 'Enter the **Area Name** (for example "Kitchen Walk-in").'),
      save('Add', 'storage area'),
    ],
  }),
  formGuide({
    id: 'create-master-item', title: 'Add an item', topic: ['product-maintenance', 'items-master'],
    route: 'product/masteritems', navigate: 'Product Maintenance › Product › Items Master', add: 'Add Item',
    fields: [
      f('Item Barcode', 'Enter the **Item Barcode**.'),
      f('Item Code', 'Enter the **Item Code**.'),
      f('Item Name', 'Enter the **Item Name**.'),
      f('Receipt Name', 'Enter the **Receipt Name**, the name printed for customers.'),
      f('Department', 'Choose the **Department**.'),
      f('Category', 'Choose the **Category** (the list shows categories of the chosen department).'),
      f('Storage Area', 'Optional: choose a **Storage Area**, and turn on **Perishable Item** if it spoils.'),
      save('Add', 'item'),
    ],
    tip: 'Use the side menu in the form to fill in **Pricing & Options**, **Inventory & System** and **Product Image** before saving. Required fields are marked with *.',
  }),
  formGuide({
    id: 'create-template', title: 'Create an items template', topic: ['product-maintenance', 'items-template'],
    route: 'product/templates', navigate: 'Product Maintenance › Product › Items Template', add: 'Add Template',
    fields: [
      f('Branches', 'Choose the **Branches** the template is for.'),
      f('Terminal #', 'Enter the **Terminal #**.'),
      f('Template Name', 'Enter a **Template Name**.'),
      f('Effectivity Date', 'Optional: set an **Effectivity Date** and **End Date**, and tick the days of the week it should run.'),
      f('Set as Default Template', 'Or tick **Set as Default Template** for your standard menu.'),
      save('Add', 'template'),
    ],
    tip: 'Next, click the green grid icon on the template to add items, then click **Apply** to send it to the POS.',
  }),

  // ── Store Maintenance
  formGuide({
    id: 'add-operating-hours', title: 'Set operating hours', topic: ['store-maintenance', 'operating-hours'],
    route: 'store/operatinghours', navigate: 'Store Maintenance › Store › Operating Hours', add: 'Add Operating Hour',
    fields: [
      f('Branch', 'Choose the **Branch**.'),
      f('Day of Week', 'Choose the **Day of Week**.'),
      f('Open Time', 'Set the **Open Time**.'),
      f('Close Time', 'Set the **Close Time**.'),
      { target: { dialogButton: 'Add Day' }, text: 'Click **+ Add Day** to add more days before saving.' },
      save('Add', 'schedule'),
    ],
  }),
  formGuide({
    id: 'add-tax-setting', title: 'Add a tax setting', topic: ['store-maintenance', 'tax-settings'],
    route: 'store/taxsettings', navigate: 'Store Maintenance › Store › Tax Settings', add: 'Add Tax Setting',
    fields: [
      f('Branch', 'Choose the **Branch**.'),
      f('Tax Percentage', 'Enter the **Tax Percentage (%)**.'),
      sel('p-selectbutton', 'Choose **VAT Inclusive** or **VAT Exclusive**.'),
      save('Add', 'tax setting'),
    ],
  }),
  formGuide({
    id: 'add-discount', title: 'Add a discount', topic: ['store-maintenance', 'discount-maintenance'],
    route: 'store/discount', navigate: 'Store Maintenance › Store › Discount', add: 'Add Discount',
    fields: [
      f('Branch(es)', 'Choose the **Branch(es)**.'),
      f('Discount Name', 'Enter the **Discount Name**.'),
      f('Discount Method', 'Choose **Percentage** or **Amount**.'),
      f('Percentage (%)', 'Enter the discount value.'),
      f('Select Discount Type', 'Choose the **Discount Type** used for reports (for example Senior Citizen, PWD).'),
      f('Active Status', 'Make sure **Active Status** is on.'),
      { target: { dialogButton: 'Add Rule' }, text: 'Optional: click **+ Add Rule** to limit the discount to certain days, dates or times.' },
      save('Save', 'discount'),
    ],
  }),
  formGuide({
    id: 'add-order-type', title: 'Add an order type', topic: ['store-maintenance', 'order-type-maintenance'],
    route: 'store/ordertype', navigate: 'Store Maintenance › Store › Order Type', add: 'Add Order Type',
    fields: [
      f('Branch(es)', 'Choose the **Branch(es)**.'),
      f('Order Type Name', 'Enter the **Order Type Name** (for example "Grab").'),
      f('Method', 'Choose the pricing **Method**: Percentage or Price.'),
      f('Price Type', 'Choose the **Price Type**.'),
      f('Additional Receipt', 'Set how many **Additional Receipt** copies to print.'),
      f('Service Charge', 'Turn **Service Charge** on or off.'),
      f('Active Status', 'Make sure **Active Status** is on so it shows on the POS.'),
      save('Save', 'order type'),
    ],
  }),
  formGuide({
    id: 'add-gift-check', title: 'Create a gift check, voucher or coupon', topic: ['store-maintenance', 'gift-check'],
    route: 'store/giftcheck', navigate: 'Store Maintenance › Store › Gift Check, Voucher, & Coupon', add: 'Add Gift Check',
    fields: [
      f('Branch(es)', 'Choose the **Branch(es)**.'),
      sel('p-selectbutton', 'Choose the type: **Gift Check**, **Voucher** or **Coupon**.'),
      f('Gift Check Name', 'Enter the **Name**.'),
      f('Amount', 'Enter the **Amount**.'),
      f('Expiration Date', 'Optional: set an **Expiration Date**.'),
      f('Active Status', 'Make sure **Active Status** is on.'),
      save('Save', 'template'),
    ],
    tip: 'Next, add serial numbers on the **Serial Numbers** page so the codes can be redeemed.',
  }),
  formGuide({
    id: 'add-payment-method', title: 'Add a payment method', topic: ['store-maintenance', 'payment-method'],
    route: 'store/paymentmethod', navigate: 'Store Maintenance › Store › Payment Method', add: 'Add Payment Method',
    fields: [
      f('Branch(es)', 'Choose the **Branch(es)**.'),
      f('Terminal #', 'Enter the **Terminal #**.'),
      f('Payment Type', 'Choose the **Payment Type**: Charge (e-wallets and apps) or Bank (cards).'),
      f('Method Name', 'Enter the **Method Name** (for example "GCash").'),
      f('Active Status', 'Make sure **Active Status** is on.'),
      save('Save', 'payment method'),
    ],
  }),
  formGuide({
    id: 'add-pos-user', title: 'Add a POS user', topic: ['store-maintenance', 'pos-users'],
    route: 'store/useraccount', navigate: 'Store Maintenance › Store › POS Users › User Account', add: 'Add User',
    fields: [
      f('Access Level', 'Choose the **Access Level** (for example Cashier).'),
      f('Branches', 'Choose the **Branches** the user can work in.'),
      f('User Name', 'Enter the **User Name**.'),
      f('Password', 'Enter a **Password**.'),
      f('Confirm Password', 'Type the password again in **Confirm Password**.'),
      f('Status', 'Make sure **Status** is on.'),
      save('Confirm', 'user'),
    ],
  }),
  formGuide({
    id: 'add-void-reason', title: 'Add a void reason', topic: ['store-maintenance', 'void-reason'],
    route: 'store/voidreason', navigate: 'Store Maintenance › Store › Void Reason', add: 'Add Void Reason',
    fields: [
      f('Reason', 'Type the explanation in **Reason** (for example "Customer Changed Mind").'),
      f('Return Stock', 'Turn on **Return Stock** if voided items should go back into inventory.'),
      save('Add Void Reason', 'reason'),
    ],
  }),

  // ── Warehouse Inventory
  formGuide({
    id: 'add-incoming-purpose', title: 'Add an incoming purpose', topic: ['warehouse-inventory', 'incoming-purpose'],
    route: 'inventory/incomingpurpose', navigate: 'Inventory Maintenance › Warehouse Inventory › Incoming Purpose', add: 'Add Purpose',
    fields: [
      f('Purpose Description', 'Enter the **Purpose Description** (for example "Supplier Delivery").'),
      save('Add Purpose', 'purpose'),
    ],
  }),
  formGuide({
    id: 'add-outgoing-purpose', title: 'Add an outgoing purpose', topic: ['warehouse-inventory', 'outgoing-purpose'],
    route: 'inventory/outgoingpurpose', navigate: 'Inventory Maintenance › Warehouse Inventory › Outgoing Purpose', add: 'Add Purpose',
    fields: [
      f('Purpose Description', 'Enter the **Purpose Description** (for example "Restock Store" or "Wastage").'),
      f('Requires Branch Destination', 'Turn on **Requires Branch Destination** if the stock moves to a branch. Leave it off for wastage or spills.'),
      save('Add Purpose', 'purpose'),
    ],
  }),
  formGuide({
    id: 'add-supplier', title: 'Add a supplier', topic: ['warehouse-inventory', 'suppliers'],
    route: 'inventory/suppliers', navigate: 'Inventory Maintenance › Warehouse Inventory › Suppliers', add: 'Add Supplier',
    fields: [
      f('Supplier Name', 'Enter the **Supplier Name**.'),
      save('Add Supplier', 'supplier'),
    ],
  }),

  // ── Web Maintenance
  formGuide({
    id: 'add-branch', title: 'Add a branch', topic: ['web-maintenance', 'branch'],
    route: 'web/branch', navigate: 'Web Maintenance › Web › Branch', add: 'Add Branch',
    fields: [
      f('Branch Code', 'Enter the **Branch Code** (letters and numbers only).'),
      f('Branch Name', 'Enter the **Branch Name** (at least one letter; only - ( ) symbols allowed).'),
      f('Store Name', 'Enter the **Store Name**.'),
      f('Country', 'Choose the **Country**, then **Island**, **Region**, **Government** and **City**.'),
      save('Add Branch', 'branch'),
    ],
  }),
  formGuide({
    id: 'add-group', title: 'Create a branch group', topic: ['web-maintenance', 'group'],
    route: 'web/group', navigate: 'Web Maintenance › Web › Group', add: 'Add Group',
    fields: [
      f('Group Code', 'Enter a unique **Group Code**.'),
      f('Group Name', 'Enter the **Group Name**.'),
      f('Description', 'Optional: add a **Description**.'),
      f('Assign Branches', 'Choose the branches in **Assign Branches**.'),
      save('Save', 'group'),
    ],
  }),
  formGuide({
    id: 'add-collection', title: 'Create a collection', topic: ['web-maintenance', 'collection'],
    route: 'web/collection', navigate: 'Web Maintenance › Web › Collection', add: 'Add Collection',
    fields: [
      f('Collection Code', 'Enter the **Collection Code**.'),
      f('Collection Name', 'Enter the **Collection Name**.'),
      f('Description', 'Optional: add a **Description**.'),
      f('Assign Groups', 'Choose the groups in **Assign Groups**.'),
      save('Save', 'collection'),
    ],
  }),
  formGuide({
    id: 'add-web-user', title: 'Add a web dashboard user', topic: ['web-maintenance', 'user-account'],
    route: 'web/createaccount', navigate: 'Web Maintenance › Web › User Account', add: 'Add User',
    fields: [
      f('Username', 'Enter the **Username**.'),
      f('Email', 'Enter the user\'s **Email**.'),
      f('Password', 'Enter an initial **Password**.'),
      f('Postype', 'Check the **Postype**.'),
      f('Role', 'Choose the **Role**: Company Admin, Regional Manager, Area Manager or User.'),
      f('Permission', 'Choose the **Permission / Access Level** (and the collections, groups or branch the role asks for).'),
      save('Add', 'user'),
    ],
  }),

  // ═════════════ Reading pages (no forms): dashboard, reports, monitors
  page({
    id: 'read-summary-cards', title: 'Read the summary cards', topic: ['dashboard', 'summary-metrics'],
    route: 'dashboard-sales', navigate: 'Dashboards › Sales Analytics',
    markers: [
      t('Total Gross Sales', '**Total Gross Sales**: revenue before any deductions.'),
      t('Total Net Sales', '**Total Net Sales**: revenue after discounts and refunds.'),
      t('Total Transactions', '**Total Transactions**: number of receipts processed.'),
      t('Total Sold Items', '**Total Sold Items**: total quantity of products sold.'),
      t('Average Check', '**Average Check**: average spend per transaction.'),
    ],
    tip: 'The cards update every time you click **Apply** in the filter panel.',
  }),
  page({
    id: 'use-sales-charts', title: 'Use the sales charts', topic: ['dashboard', 'charts'],
    route: 'dashboard-sales', navigate: 'Dashboards › Sales Analytics',
    markers: [
      sel('p-selectbutton', 'Switch the **Net Sales Summary** between a **Line** and **Bar** chart. Hover over the chart to see each day\'s amount.'),
      f('Show Previous Year Data', 'Turn on **Show Previous Year Data** to compare each branch with the same period last year.'),
      t('Item Ranking', '**Item Ranking** lists your top-selling items.'),
      t('Payment Methods', '**Payment Methods** shows how customers paid.'),
      t('Revenue Share by Order Type', '**Revenue Share by Order Type** shows sales by Dine In, Take Out, delivery and so on.'),
    ],
  }),
  page({
    id: 'average-daily-sales', title: 'Check average daily sales', topic: ['dashboard', 'average-daily-sales'],
    route: 'dashboard-sales', navigate: 'Dashboards › Sales Analytics',
    markers: [
      t('Average Daily Sales', 'Scroll down to **Average Daily Sales**.'),
      sel('p-dropdown', 'Choose **All** days, **Weekday** or **Weekend**.', 2),
      t('Month', 'Read the monthly totals in the table. Click the funnel icon on a column to sort or filter it.'),
    ],
  }),

  // ── Sales reports
  page({
    id: 'run-sales-summary', title: 'Run and export the Sales Summary', topic: ['sales-reports', 'sales-summary'],
    route: 'sales/salesummary', navigate: 'Sales › Reports › Sales Summary',
    markers: [
      ...FILTER,
      b('Excel', 'Click **Excel** or **PDF** to export the table.'),
      sel('input[placeholder="Search Keyword"]', 'Type in **Search Keyword** to find rows.'),
      t('Branch (Ascending)', 'Change the sort order.'),
      t('columns selected', 'Show or hide columns.'),
      sel('tbody a.url', 'Click **Transactions | Items** to see the records behind a branch.'),
    ],
  }),
  {
    id: 'drill-into-transactions', title: 'Drill into transactions and items', topic: ['sales-reports', 'sales-summary-details'],
    route: 'sales/salesummary', navigate: 'Sales › Reports › Sales Summary',
    shots: [
      { markers: [sel('tbody a.url', 'In the **Action** column, click **Transactions | Items** for the branch.')] },
      {
        view: [{ selector: 'tbody a.url' }],
        markers: [
          sel('button:has(.pi-arrow-left)', 'Use the green back arrow to return to the Sales Summary.'),
          t('Action', 'In the **Action** column, click the **eye icon** to view the full receipt, or the **box icon** to see the items in that transaction.'),
          b('Excel', 'Use **Excel**, **PDF**, search, sort and the column selector here too.'),
        ],
      },
    ],
  },
  page({
    id: 'run-item-ranking', title: 'Find your best and worst sellers', topic: ['sales-reports', 'item-ranking'],
    route: 'sales/itemranking', navigate: 'Sales › Reports › Item Ranking',
    markers: [
      ...FILTER,
      t('Best Selling Item', '**Best Selling Item** and **Least Selling Item** show the top and bottom products.'),
      sel('p-selectbutton', 'Rank by **Quantity Sold**, **Amount Sold** or **Both**.'),
      sel('p-inputswitch', 'Turn on **Exclude Zero Amount Sold** to hide free items.'),
      b('Excel', 'Click **Excel** or **PDF** to export.'),
    ],
  }),
  page({
    id: 'run-cashier-sales', title: 'Review cashier sales', topic: ['sales-reports', 'cashier-sales'],
    route: 'sales/cashiersales', navigate: 'Sales › Reports › Cashier Sales',
    markers: [
      ...FILTER,
      t('Cashier', 'Each row is one cashier on one date, with their **Net** and **Gross** sales.'),
      t('Cash', 'Scroll sideways for each payment method, plus **Void** and **Discount** totals.'),
      b('Excel', 'Click **Excel** or **PDF** to export.'),
    ],
  }),
  page({
    id: 'run-sales-by-period', title: 'Compare sales by period', topic: ['sales-reports', 'sales-by-period'],
    route: 'sales/salesbyperiod', navigate: 'Sales › Reports › Sales By Period',
    markers: [
      ...FILTER,
      sel('p-selectbutton', 'Choose **Hourly**, **Daily**, **Monthly** or **Day of the Week**. The cards above show the peak period.'),
      b('Excel', 'Click **Excel** or **PDF** to export the table.'),
    ],
  }),
  page({
    id: 'run-tender-sales', title: 'See sales by payment method', topic: ['sales-reports', 'tender-sales'],
    route: 'sales/tendersales', navigate: 'Sales › Reports › Tender Sales',
    markers: [
      ...FILTER,
      t('Tender Type', 'The summary table shows the total for each payment type. Click the icon next to **OTHER** for e-wallet and delivery-app details.'),
      t('Payment Methods', 'The pie chart shows the same split visually.'),
      t('Transaction No (Ascending)', '**Tender Sales Detail** lists every transaction and how it was paid.'),
    ],
  }),
  page({
    id: 'run-discount-report', title: 'Check discounts given', topic: ['sales-reports', 'discount-report'],
    route: 'sales/discount', navigate: 'Sales › Reports › Discount',
    markers: [
      ...FILTER,
      t('Senior Citizen Discount', 'Each column is one discount type (Senior Citizen, PWD, Solo Parent and more). Hover over the chart above for daily amounts.'),
      b('Excel', 'Click **Excel** or **PDF** to export for auditing.'),
    ],
  }),
  page({
    id: 'run-order-type', title: 'Analyze order types', topic: ['sales-reports', 'order-type-report'],
    route: 'sales/ordertype', navigate: 'Sales › Reports › Order Type',
    markers: [
      ...FILTER,
      t('Revenue Share by Type', '**Revenue Share by Type** shows how sales are split across order types.'),
      t('Spending Behavior by Order Type', '**Spending Behavior** compares the median and average order value. Scroll down for the insight cards.'),
    ],
  }),
  page({
    id: 'run-post-void', title: 'Review voided transactions', topic: ['sales-reports', 'post-void'],
    route: 'sales/postvoid', navigate: 'Sales › Reports › Post Void',
    markers: [
      ...FILTER,
      t('Reason', 'Each row shows who voided the sale, who authorized it, and the **Reason**.'),
      b('Excel', 'Click **Excel** or **PDF** to export the audit trail.'),
    ],
  }),
  page({
    id: 'run-product-mix', title: 'See sales by product variant', topic: ['sales-reports', 'product-mix'],
    route: 'sales/productmix', navigate: 'Sales › Reports › Product Mix',
    markers: [
      ...FILTER,
      sel('a:has(.pi-chevron-right), button:has(.pi-chevron-right)', 'Click the green arrow to expand a product and see each variant.'),
      t('% Sales', '**% Sales** shows each product\'s share of total sales.'),
      b('Excel', 'Click **Excel** to download the report.'),
    ],
  }),
  {
    id: 'download-reports', title: 'Download several reports at once', topic: ['sales-reports', 'download-reports'],
    route: 'sales/downloadreports', navigate: 'Sales › Reports › Download Reports',
    shots: [{
      scope: 'Download Reports',
      markers: [
        f('File Format', 'Choose **PDF** or **Excel**.'),
        f('Reports Selection', 'Choose one or more reports. With Excel and several reports, choose **Separate Files (ZIP)** or **Single Workbook (Tabs)**.'),
        f('Date Range', 'Choose a date preset or a custom range.'),
        f('Branches', 'Choose the branches to include.'),
        { target: { dialogButton: 'Download' }, text: 'Click **Download**.' },
      ],
    }],
  },
  page({
    id: 'compare-reports', title: 'Compare two reports side by side', topic: ['sales-reports', 'report-comparison'],
    route: 'sales/reportcomparison', navigate: 'Sales › Reports › Report Comparison',
    markers: [
      t('Select Report', 'In **Report A**, choose the report type.'),
      sel('p-multiselect', 'Choose the branch(es).'),
      sel('p-dropdown', 'Choose the date range.', 1),
      b('Copy', 'Click **Copy** to copy these settings to Report B, then change what you want to compare.'),
      b('Compare', 'Click **Compare** to load both reports.'),
      b('Clear All', 'Click **Clear All** to reset both sides.'),
    ],
  }),

  // ── Product Maintenance (extra)
  page({
    id: 'use-list-controls', title: 'Use the list controls', topic: ['product-maintenance', 'standard-controls'],
    route: 'product/department', navigate: 'Any Product Maintenance list, e.g. Department',
    markers: [
      sel('input[placeholder="Search Keyword"]', 'Type in **Search Keyword** to find an entry.'),
      b('Import Department', 'Click **Import** to upload many entries from a file.'),
      b('Add Department', 'Click **+ Add** to create one entry.'),
      sel('button:has(.pi-pencil)', 'Click the **pencil icon** to edit an entry.'),
    ],
  }),
  {
    id: 'set-item-pricing', title: 'Set prices and stock levels', topic: ['product-maintenance', 'items-master'],
    route: 'product/masteritems', navigate: 'Product Maintenance › Product › Items Master',
    shots: [
      {
        open: 'Add Item', view: [{ text: 'Pricing & Options' }], crop: 'dialog',
        markers: [
          f('Cost Price', 'Enter the **Cost Price**.'),
          f('Markup', 'Enter the **Markup**.'),
          f('Price', 'Check the selling **Price**. You can also set up to four alternative prices.'),
          f('Finished Good', 'Tick what applies: **Finished Good**, **Raw Material**, **Composition**, **Non-VAT**, **Discount Exempt**.'),
        ],
      },
      {
        open: 'Add Item', view: [{ text: 'Inventory & System' }], crop: 'dialog',
        markers: [
          f('Minimum', 'Set the **Minimum** and **Maximum Inventory Levels** for low-stock alerts.'),
          f('Unit Type', 'Choose the **Unit Type** and **Unit**.'),
          f('Printer', 'Choose the **Printer Assignment** (for example Kitchen Printer).'),
        ],
      },
    ],
  },
  {
    id: 'add-product-image', title: 'Add a product image', topic: ['product-maintenance', 'product-image'],
    route: 'product/masteritems', navigate: 'Product Maintenance › Product › Items Master',
    shots: [{
      open: 'Add Item', view: [{ text: 'Product Image' }], crop: 'dialog',
      markers: [
        t('Upload', 'Click the green **Upload** button, or drag a JPG or PNG (up to 5MB) into the box.'),
        t('Image URL', 'Or switch to **Image URL Link** and paste a link. For Google Drive use `https://lh3.googleusercontent.com/d/FILE_ID`.'),
      ],
    }],
  },
  page({
    id: 'build-customization', title: 'Build a customization group', topic: ['product-maintenance', 'product-customization'],
    route: 'product/customization', navigate: 'Product Maintenance › Product › Product Customization',
    markers: [
      sel('p-selectbutton', 'Use **Value Preset** to create reusable option lists, and **Group Preset** to build the ordering flow.'),
      b('Add group', 'Click **+ Add group** to start a new flow.'),
      sel('button:has(.pi-plus)', 'Click the green **+** to add a sub group (for example "Sugar Level").', 1),
      sel('p-dropdown', 'Use **Link Value Preset** to pull in a ready-made list.'),
    ],
  }),
  page({
    id: 'set-selection-rules', title: 'Set selection and conditional rules', topic: ['product-maintenance', 'selection-rules'],
    route: 'product/customization', navigate: 'Product Maintenance › Product › Product Customization',
    markers: [
      sel('button:has(.pi-pencil)', 'Click the **pencil icon** on a sub group to set its **Selection Type** (Single, Multiple, Multiple Repeated), min/max and **Is Required**.'),
      sel('button:has(.pi-ellipsis-v)', 'Click the **three-dot menu** and choose **Rules** to add a conditional rule for the whole group.'),
    ],
    tip: 'For a rule on a single option, click the option card (it turns green), then click the purple **Rules** button.',
  }),
  page({
    id: 'edit-composition', title: 'Build a recipe (composition)', topic: ['product-maintenance', 'composition'],
    route: 'product/composition', navigate: 'Product Maintenance › Product › Composition',
    markers: [
      sel('input[placeholder="Search Keyword"]', 'Search for the finished item.'),
      t('Action', "In the **Action** column, click the **pencil icon** to open an item's recipe, then **+ Add Composed Items**, set each **Qty** and **Unit**, and click **Save**. The download icon exports that item's Bill of Materials."),
      b('Bill of Materials', 'Click **Bill of Materials** to export every recipe.'),
      b('Import Composition', 'Or click **Import Composition** to upload recipes from a file.'),
    ],
    tip: 'Only items marked **Raw Material** in Items Master can be added as ingredients.',
  }),
  {
    id: 'set-up-hotkeys', title: 'Set up POS hotkeys', topic: ['product-maintenance', 'product-hotkeys'],
    route: 'product/hotkeys', navigate: 'Product Maintenance › Product › Product Hotkeys',
    shots: [
      { markers: [sel('button[ptooltip="Add New Group"], button:has(.pi-plus)', 'Click the green **+** in **Hotkey Groups** to add a group.')] },
      {
        open: 'Add Hotkey Group', crop: 'dialog',
        markers: [
          f('Group Name', 'Enter the **Group Name** (for example "Drink").'),
          f('Order Type', 'Choose the **Order Type**.'),
        ],
      },
    ],
    tip: 'Then add **Subgroup Tabs** with **+ Add Subgroup Tab**, and fill each tab with **+ Add Item**. Use the arrows to reorder.',
  },

  {
    id: 'bulk-images', title: 'Add product photos in bulk', topic: ['product-maintenance', 'bulk-images'],
    route: 'product/bulkimage', navigate: 'Product Maintenance › Product › Items Master',
    shots: [
      {
        route: 'product/masteritems',
        markers: [b('Bulk Images', 'On **Items Master**, click **Bulk Images** to open the Bulk Image Hub.')],
      },
      {
        markers: [
          t('Drag & drop bulk photos here', 'Drag your photos onto the dashed box, or click **browse**. JPG, PNG, WEBP and GIF work, and you can add many at once.'),
          sel('[title="Upload from computer"], [ptooltip="Upload from computer"], [aria-label="Upload from computer"]', 'Or use the **upload icon**.'),
          sel('[title="Import a Google Drive folder"], [ptooltip="Import a Google Drive folder"], [aria-label="Import a Google Drive folder"]', 'Photos in Google Drive? Use the **G** icon (or **Import from a Drive folder**).'),
          sel('[title^="Import image links"], [ptooltip^="Import image links"], [aria-label^="Import image links"]', 'Have image links? Use the **link icon** (or **paste links / CSV**) with a barcode and URL on each row.'),
        ],
      },
      {
        markers: [
          b('Auto-Match', 'Fastest way: name each photo after the barcode or item code (e.g. 4800123.jpg) and click **Auto-Match**.'),
          b('Missing', 'To link by hand, open the **Missing** tab to see products without a photo.'),
          sel('input[placeholder^="Search Barcode"]', 'Search for a product and click it.'),
          t('MEDIA POOL', 'In the **Media Pool**, double-click a photo or drag it onto the product. To give several products the same photo, tick their boxes first (Shift+click ticks a range).'),
          b('Link Image to Product', 'Or click **Link Image to Product**.'),
          b('Remove / Unlink Image', 'Linked the wrong photo? Click **Remove / Unlink Image**.'),
          b('Next Missing Image Item', 'Click **Next Missing Image Item →** to move to the next product without a photo.'),
        ],
      },
      {
        markers: [
          sel('.header-progress', 'Check the progress bar: **saved** photos are live, **staged** ones are waiting to be saved.'),
          b('Save', 'Click **Save** to apply all staged links.'),
        ],
      },
    ],
    tip: 'Links stay **staged** until you click **Save**. One photo can be used by many products.',
  },
  {
    id: 'set-item-visibility', title: 'Hide an item from Sales Entry', topic: ['product-maintenance', 'item-visibility'],
    route: 'product/masteritems', navigate: 'Product Maintenance › Product › Items Master',
    shots: [
      {
        view: [{ selector: 'button[ptooltip="More Actions"]' }],
        markers: [
          sel('button[ptooltip="More Actions"]', 'Click the **⋮ (More Actions)** button at the top right.'),
          t('Item Visibility', 'Choose **Item Visibility**.'),
        ],
      },
      {
        view: [{ selector: 'button[ptooltip="More Actions"]' }, { text: 'Item Visibility' }],
        crop: 'dialog',
        markers: [
          sel('input', 'Search for the product, or filter by department and category.'),
          sel('label.switch', 'Switch the toggle to **Hidden** (grey). The product will no longer show on **Sales Entry**, but can still be used in customizations, add-ons and combos. Switch it back to **Visible** (green) to show it again.'),
          { target: { dialogButton: 'Close' }, text: 'Click **Close** when you are done.' },
        ],
      },
    ],
  },
  {
    id: 'archive-item', title: 'Archive an item', topic: ['product-maintenance', 'archive-item'],
    route: 'product/masteritems', navigate: 'Product Maintenance › Product › Items Master',
    shots: [
      {
        markers: [sel('tbody button:has(.pi-folder)', 'In the **Action** column, click the **folder icon** on the item you want to archive.')],
      },
      {
        view: [{ selector: 'tbody button:has(.pi-folder)' }],
        crop: 'dialog',
        markers: [
          t('Item Name', 'Check the **Item Name**, **Barcode** and **Item Code** to make sure it is the right item.'),
          { target: { dialogButton: 'Archive' }, text: 'Click **Archive**. The item becomes inactive, but its sales history is kept.' },
        ],
      },
      {
        view: [{ selector: 'button[ptooltip="More Actions"]' }],
        markers: [t('Archived Items', 'To see archived items later, click **⋮ (More Actions)** and choose **Archived Items**.')],
      },
    ],
  },

  // ── Store Maintenance (extra)
  {
    id: 'add-serial-numbers', title: 'Load serial numbers', topic: ['store-maintenance', 'serial-numbers'],
    route: 'store/gc-inventory', navigate: 'Store Maintenance › Store › Gift Check, Voucher, & Coupon › Serial Numbers',
    shots: [
      {
        markers: [
          sel('p-selectbutton', 'Filter by **ALL**, **Gift Check**, **Voucher** or **Coupon**.'),
          sel('input[placeholder="Search Inventory"]', 'Search for a code.'),
          b('Add New', 'Click **+ Add New**.'),
        ],
      },
      {
        open: 'Add New', crop: 'dialog',
        markers: [
          sel('p-selectbutton', 'Choose the promo category.'),
          sel('p-dropdown', 'Choose the template.'),
          f('Quantity', 'Set the **Quantity**.'),
          f('Serial', 'Type the **Serial Numbers**.'),
          { target: { dialogButton: 'Save All' }, text: 'Click **Save All**.' },
        ],
      },
    ],
  },
  page({
    id: 'check-pos-status', title: 'Check terminal status', topic: ['store-maintenance', 'pos-status'],
    route: 'store/posstatus', navigate: 'Store Maintenance › Store › POS Status',
    markers: [
      sel('p-selectbutton', 'Show **ALL**, **ONLINE** or **OFFLINE** terminals.'),
      t('All Branches', 'Filter by branch.'),
      sel('button:has(.pi-file)', 'Click the **document icon** to see the terminal\'s latest receipt.'),
      sel('button:has(.pi-list)', 'Click the **list icon** to see its activity log.'),
      sel('tbody button:has(.pi-refresh)', 'Click the **refresh icon** to ping one terminal.'),
      b('Ping All Terminals', 'Or click **Ping All Terminals** to check them all.'),
    ],
  }),
  {
    id: 'offline-alerts', title: 'Get emails when a terminal goes offline', topic: ['store-maintenance', 'pos-settings'],
    route: 'store/settings', navigate: 'Store Maintenance › Store › POS Settings',
    shots: [
      {
        markers: [
          b('Notify When Offline', 'Click **Notify When Offline**.'),
          t('All Branches', 'To change a terminal\'s settings instead, filter by branch and click its card.'),
        ],
      },
      {
        open: 'Notify When Offline', crop: 'dialog',
        markers: [
          f('Schedule Mode', 'Choose the **Schedule Mode**: a fixed schedule (twice daily) or a recurring interval, and set the run times.'),
          f('Sync Inactivity Threshold', 'Choose how long a terminal can be inactive before it counts as offline (6h, 12h or 24h).'),
          f('Primary Receiver', 'Enter the **Primary Receiver** email.'),
          f('CC Emails', 'Optional: add **CC Emails**, pressing **Enter** after each. You can also set different emails per branch below.'),
          { target: { dialogButton: 'Save Changes' }, text: 'Click **Save Changes**.' },
        ],
      },
    ],
  },
  {
    id: 'reprint-receipts', title: 'Find and reprint receipts', topic: ['store-maintenance', 'receipt-printing'],
    route: 'store/receipt', navigate: 'Store Maintenance › Store › Receipt Printing',
    shots: [
      { markers: [...FILTER, sel('tbody a.url', 'Click **Transactions** next to a branch.')] },
      {
        view: [{ selector: 'tbody a.url' }],
        markers: [
          b('EJ Files', 'Click **EJ Files** to download the transactions as a ZIP.'),
          b('Batch Print', 'Click **Batch Print** to print them all.'),
          sel('tbody button:has(.pi-eye), tbody a:has(.pi-eye)', 'Click the **eye icon** to open one receipt, then **Download** or **Print**.'),
        ],
      },
    ],
  },
  page({
    id: 'search-audit-logs', title: 'Search the audit logs', topic: ['store-maintenance', 'audit-logs'],
    route: 'store/logs', navigate: 'Store Maintenance › Store › Audit Logs',
    markers: [
      sel('p-selectbutton', 'Switch between **Timeline** and **Table**.'),
      t('Select Branch', 'Choose the branch, then the module or user.'),
      sel('p-dropdown', 'Choose the date range.', 2),
      sel('input[placeholder="Search..."]', 'Search for a keyword.'),
      b('Apply', 'Click **Apply**.'),
    ],
  }),
  page({
    id: 'backup-database', title: 'Back up the database', topic: ['store-maintenance', 'database-backup'],
    route: 'database', navigate: 'Store Maintenance › Database Backup',
    markers: [
      f('Target Source', 'Choose the **Target Source**.'),
      b('TRIGGER DB BACKUP', 'Click **TRIGGER DB BACKUP** to start a backup.'),
      t('Database Backup History Table', 'Find your backups in the history table. Use **Download** to save a copy. Only use **Restore** when you are sure.'),
    ],
  }),

  // ── Warehouse Inventory (extra)
  page({
    id: 'receive-stock', title: 'Receive a delivery', topic: ['warehouse-inventory', 'incoming-inventory'],
    route: 'inventory/incominginventory', navigate: 'Inventory Maintenance › Warehouse Inventory › Incoming Inventory',
    markers: [
      f('Purpose', 'Choose the **Purpose**.'),
      f('Supplier', 'Choose the **Supplier**.'),
      f('Outgoing #', 'Optional: add a reference number and **Remarks**.'),
      f('Update Average Costing', 'Turn **Update Average Costing** on to update cost prices everywhere, or off to keep them (for free samples).'),
      t('Search and select items...', 'Search for the items received and add them.'),
      t('Expiry Date', 'For each item, enter the **Expiry Date**, **Cost Price**, **Qty** and **Unit**.'),
      b('Submit', 'Click **Submit**.'),
    ],
  }),
  {
    id: 'fulfil-stock-request', title: 'Approve and send a stock request', topic: ['warehouse-inventory', 'stock-request'],
    route: 'inventory/stockrequestmanagement', navigate: 'Inventory Maintenance › Warehouse Inventory › Stock Request',
    shots: [
      {
        markers: [
          sel('tbody button:has(.pi-box)', 'Click the **box icon** to review the requested items.'),
          sel('tbody p-dropdown', 'Open the **Action** menu and choose **Approve** or **Deny**.'),
        ],
      },
      {
        route: 'inventory/outgoinginventory',
        markers: [
          f('Purpose', 'Go to **Outgoing Inventory** and choose the **Purpose**.'),
          f('Branch Destination', 'Choose the **Branch Destination**.'),
          f('Stock Request', 'Choose the approved request. Its items fill in automatically.'),
          b('Submit', 'Review the items and click **Submit**.'),
        ],
      },
    ],
  },
  page({
    id: 'track-deliveries', title: 'Track a delivery', topic: ['warehouse-inventory', 'outgoing-status'],
    route: 'inventory/outgoingstatusmanagement', navigate: 'Inventory Maintenance › Warehouse Inventory › Outgoing Status',
    markers: [
      sel('tbody p-dropdown', 'Use **Action** to move the delivery to **FOR DELIVERY**, **IN TRANSIT**, or **CANCEL** it.'),
      sel('tbody button:has(.pi-box)', 'Click the **box icon** to see the items.'),
      sel('tbody button:has(.pi-download)', 'Click the **download icon** to print the delivery receipt.'),
    ],
    tip: 'If a branch reports **RECEIVED_W_DISC**, click the checkmark icon to resolve the missing items.',
  }),
  page({
    id: 'count-stock', title: 'Do a physical count', topic: ['warehouse-inventory', 'physical-count'],
    route: 'inventory/warehousepcount', navigate: 'Inventory Maintenance › Warehouse Inventory › Physical Count Entry',
    markers: [
      b('New PCount Session', 'Click **+ New PCount Session**.'),
      b('Draft', 'Open your session from the **Draft** tab, enter the counted quantities, and click **Save Draft** to pause.'),
      b('Posted', 'When done, click **Post Session**. Posted counts appear under **Posted**.'),
    ],
  }),
  page({
    id: 'read-stock-report', title: 'Check warehouse stock', topic: ['warehouse-inventory', 'stock-report'],
    route: 'inventory/stockreport', navigate: 'Inventory Maintenance › Warehouse Inventory › Stock Report',
    markers: [
      sel('input[placeholder="Search Keyword"]', 'Search for an item.'),
      t('Barcode', 'Click the green arrow next to an item\'s barcode to see its delivery batches.'),
      t('Age', '**Age**, **Date Received** and **Supplier** show where and when each batch came from.'),
    ],
  }),
  page({
    id: 'read-stock-movement', title: 'Trace stock movements', topic: ['warehouse-inventory', 'stock-movement'],
    route: 'inventory/stockmovementreport', navigate: 'Inventory Maintenance › Warehouse Inventory › Stock Movement',
    markers: [
      sel('p-selectbutton', 'View by **Reference No**, **Movement Type** or **Product**.'),
      sel('p-calendar', 'Set the date range.'),
      sel('input[placeholder="Search Keyword"]', 'Search.'),
      t('Action', 'Click the **box icon** in the Action column to see quantities before and after.'),
    ],
  }),

  // ── Store Inventory
  page({
    id: 'check-store-stock', title: 'Check a branch\'s stock', topic: ['store-inventory', 'store-inventory-report'],
    route: 'inventory/storeinventory', navigate: 'Inventory Maintenance › Store Inventory',
    markers: [
      sel('p-dropdown', 'Choose the branch.'),
      b('Manual Sync', 'Click **Manual Sync** to get the latest stock from the POS.'),
      t('Inventory Overview', 'Check the alert cards. Click one to list the items at minimum, low or no stock.'),
      sel('input[placeholder="Search..."]', 'Search the table. Click an item to see its stock movements.'),
      b('Export', 'Click **Export** to download the list.'),
    ],
  }),

  // ── Web Maintenance (extra)
  page({
    id: 'rename-company', title: 'Rename your company', topic: ['web-maintenance', 'company'],
    route: 'web/company', navigate: 'Web Maintenance › Web › Company',
    markers: [
      sel('tbody button:has(.pi-pencil)', 'Click the **pencil icon**, change the **Company Name**, and click **Save Changes**.'),
    ],
    tip: 'The **Company Code** cannot be changed.',
  }),
  page({
    id: 'create-permission', title: 'Create a permission template', topic: ['web-maintenance', 'permissions'],
    route: 'web/permissions', navigate: 'Web Maintenance › Web › Permissions',
    markers: [
      sel('button:has(.pi-plus)', 'Click **+** to create a template, or select one from the list.'),
      sel('input', 'Enter or change the template name.'),
      sel('p-inputswitch', 'Turn the template **Active** on or off.'),
      t('Dashboards', 'Turn modules on or off. Use the arrow on a module for detailed options. Then click **Save** at the bottom right.'),
    ],
  }),
  {
    id: 'create-api-token', title: 'Create a sync token', topic: ['web-maintenance', 'sync-api-token'],
    route: 'web/apitoken', navigate: 'Web Maintenance › Web › Sync API Token',
    shots: [
      {
        markers: [
          b('Create Token', 'Click **+ Create Token**.'),
          sel('tbody i.pi-clone', 'Use the **copy icon** to copy a token to enter on the POS.'),
        ],
      },
      {
        open: '+ Create Token', crop: 'dialog',
        markers: [
          f('Branch', 'Choose the **Branch**.'),
          f('Terminal', 'Enter the **Terminal No**.'),
        ],
      },
    ],
    tip: 'Treat tokens like passwords.',
  },
  page({
    id: 'read-task-log', title: 'Check sync tasks', topic: ['web-maintenance', 'task-report-log'],
    route: 'web/taskreport', navigate: 'Web Maintenance › Web › Task Report Log',
    markers: [
      sel('input[placeholder="Search Keyword"]', 'Search by keyword.'),
      t('Select Branch', 'Filter by branch.'),
      sel('p-calendar', 'Set the date range.'),
      t('Status', 'Check the **Status**. Click the arrow at the start of a row for notes, errors and **View METADATA**.'),
    ],
  }),
  page({
    id: 'add-city', title: 'Add a city', topic: ['web-maintenance', 'location'],
    route: 'web/location', navigate: 'Web Maintenance › Web › Location',
    markers: [
      b('Add City', 'Scroll to **Manage Cities** and click **+ Add City**.'),
    ],
    tip: 'Countries, islands, regions and governments are preset and cannot be edited.',
  }),
  {
    id: 'run-zap', title: 'Run a zap (soft-delete)', topic: ['web-maintenance', 'zap-maintenance'],
    route: 'web/zapmaintenance', navigate: 'Web Maintenance › Web › Zap Maintenance',
    shots: [
      {
        markers: [
          t('Sales Zap', 'Choose the type: **Sales Zap**, **Store Inventory Zap** or **Warehouse Zap**.'),
          f('Branch', 'Choose the **Branch**.'),
          f('Terminal No', 'Enter the **Terminal No**.'),
          f('Dynamic Date Range', 'Choose the date range.'),
          f('Justification', 'Enter the reason. It is saved in the audit log.'),
          b('Dry-Run Preview', 'Click **Dry-Run Preview** first to see what would be affected.'),
          b('Execute Zap Operation', 'Only then click **Execute Zap Operation**, read the warning, and type **I AGREE**.'),
        ],
      },
      {
        route: 'web/zapauditlog',
        markers: [
          f('SOURCE / ORIGIN', 'In **Zap Audit Logs**, filter by **Source / Origin** (POS Terminal Device or Web Console).'),
          f('PERIOD', 'Choose the period.'),
        ],
      },
    ],
    tip: 'A zap cannot be undone from the app. Make a database backup first.',
  },

  // ── Preferences
  page({
    id: 'check-sync', title: 'Check the last sync', topic: ['preferences', 'sync-status'],
    route: 'dashboard-sales', navigate: 'Any page',
    markers: [t('Last Sync', '**Last Sync** shows when your branches last sent data.')],
  }),
  page({
    id: 'open-insights', title: 'Open notification insights', topic: ['preferences', 'notification-insights'],
    route: 'dashboard-sales', navigate: 'Any page',
    markers: [sel('button:has(.pi-bell), i.pi-bell', 'Click the **bell** to see weekly insights, the daily forecast, and yesterday\'s best and least selling items.')],
  }),
  {
    id: 'change-preferences', title: 'Change your layout and dashboard widgets', topic: ['preferences', 'styling-filters'],
    route: 'dashboard-sales', navigate: 'Any page',
    shots: [
      { markers: [sel('button:has(.pi-cog), .layout-config-button', 'Click the **gear** on the right edge.')] },
      {
        view: [{ selector: 'button:has(.pi-cog), .layout-config-button:has(.pi-cog)' }],
        markers: [
          t('Color Scheme', 'Choose **Light** or **Dark**, a theme color, the app size and the **Menu Type**.'),
          b('Save Preferences', 'Choose which dashboard widgets to show, then click **Save Preferences**. Unsaved changes are lost when you leave.'),
        ],
      },
    ],
  },
  // ═════════════ Added pages: attendance, BIR, custom report, inventory items, BOM, demand, variance
  {
    id: 'staff-attendance', title: 'Check staff attendance', topic: ['sales-reports', 'staff-attendance'],
    route: 'sales/attendance', navigate: 'Sales › Reports › Staff Attendance',
    shots: [
      {
        markers: [
          sel('p-multiselect', 'Choose the branch(es). You can also narrow by collection or group.', 2),
          sel('p-calendar', 'Pick the month.'),
          sel('input[placeholder^="Search staff"]', 'Find a staff member by name, or use **Filter by Staff Name**.'),
          t('Late (Mins)', 'Read each day\'s **Time In**, **Time Out**, **Late (Mins)** and **OT (Hrs)**.'),
          b('Export DTR', 'Click **Export DTR** to download the time records.'),
          b('Shift Settings', 'Click **Shift Settings** to set shift hours and the grace period.'),
        ],
      },
      {
        open: 'Shift Settings', crop: 'dialog',
        markers: [
          f('Global Shift Start', 'Set the **Global Shift Start** for everyone.'),
          f('Global Shift End', 'Set the **Global Shift End**.'),
          f('Grace Period', 'Set the **Grace Period (Mins)**: minutes after the start that still count as on time.'),
          t('Default Shift Start', 'Optional: give a staff member their own start and end time. Blank times use the global shift.'),
          { target: { dialogButton: 'Reset All to Global' }, text: '**Reset All to Global** clears every individual schedule.' },
          { target: { dialogButton: 'Save Changes' }, text: 'Click **Save Changes**.' },
        ],
      },
    ],
  },
  page({
    id: 'run-bir-report', title: 'Run the BIR report', topic: ['sales-reports', 'bir-report'],
    route: 'sales/birreport', navigate: 'Sales › Reports › BIR Report',
    markers: [
      sel('p-calendar', 'Choose the **Month**.'),
      f('Branch', 'Choose the **Branch** (one at a time).'),
      b('Apply', 'Click **Apply** to load the report.'),
      b('Excel', 'Click **Excel** to download it.'),
      t('Gross Sales', 'Check the totals: **Gross Sales**, **Net Sales**, **Total Deductions** and **VAT Payable**.'),
    ],
  }),
  {
    id: 'build-custom-report', title: 'Build a custom report', topic: ['sales-reports', 'custom-report'],
    route: 'sales/custom-report', navigate: 'Sales › Reports › Custom Report',
    shots: [
      {
        markers: [
          sel('p-dropdown', 'Choose the year.'),
          b('ALL', 'Choose **ALL** months or a single month.'),
          f('Report Name', 'Enter a **Report Name**.'),
          f('Data Source', 'Choose the **Data Source**.'),
          t('Calculation Type', 'Choose **Sales** (amount) or **Count** (items sold).'),
          t('Chart Type', 'Choose a **Pie**, **Vertical Bar** or **Horizontal Bar** chart.'),
          t('Create your first group', 'Click **Create your first group**.'),
          t('Live Preview', 'Watch the **Live Preview** update.'),
          b('Save Report', 'Click **Save Report**.'),
        ],
      },
      {
        view: [{ text: 'Create your first group' }], crop: 'dialog',
        markers: [
          f('Group Name', 'Name the group (for example "Chocolate Flavors").'),
          f('Select Items', 'Choose the items in the group. Each item can be in only one group.'),
          { target: { dialogButton: 'Save' }, text: 'Click **Save**. Add more groups the same way.' },
        ],
      },
    ],
  },
  {
    id: 'set-up-inventory-items', title: 'Set up a branch\'s inventory items', topic: ['product-maintenance', 'inventory-items'],
    route: 'product/inventoryitems', navigate: 'Product Maintenance › Product › Inventory Items',
    shots: [
      {
        markers: [
          t('Saved Inventory Configurations', 'The cards show your saved setups, available templates and branches with a custom inventory.'),
          t('Source Templates (', 'Open the **Source Templates** tab.'),
        ],
      },
      {
        view: [{ text: 'Go to Source Templates' }],
        markers: [
          sel('input[placeholder^="Search template"]', 'Find the product template.'),
          b('Configure Exclusions', 'Click **Configure Exclusions** on its row, choose the branches and the raw materials to exclude, then save.'),
          t('Saved Inventory Materials (', 'Your saved setup appears under **Saved Inventory Materials**, where **Edit** changes it.'),
        ],
      },
    ],
  },
  page({
    id: 'read-bom-report', title: 'Check ingredient use against sales', topic: ['store-inventory', 'bom-report'],
    route: 'inventory/bomreport', navigate: 'Inventory Maintenance › Store Inventory › BOM Report',
    markers: [
      sel('p-dropdown', 'Choose the branch.'),
      sel('p-calendar', 'Set the date range.'),
      t('Unaccounted Variance', 'Compare **Total Target Consumption** with **Actual Physical Usage**. **Unaccounted Variance** is the difference.'),
      sel('input[placeholder^="Search finished"]', 'Search by product, barcode or material.'),
      b('Export Excel', 'Click **Export Excel** to download.'),
    ],
  }),
  {
    id: 'monitor-stock-demand', title: 'Monitor stock coverage and reorder', topic: ['store-inventory', 'stock-demand'],
    route: 'inventory/stock-demand', navigate: 'Inventory Maintenance › Store Inventory › Stock Demand',
    shots: [
      {
        markers: [
          t('Low Coverage Alerts', '**Low Coverage Alerts** counts items that need reordering.'),
          f('Branch', 'Filter by **Branch**, **Classification** or **Status**.'),
          b('Velocity Drift', '**Velocity Drift** shows items whose policy doesn\'t match their real sales speed.'),
          sel('th:nth-child(7)', '**Coverage** is how many days the stock will last.'),
          sel('button[ptooltip^="View ADU"]', 'The **info icon** shows the usage breakdown.'),
          sel('button[ptooltip^="Reclassify"]', 'The **tag icon** changes an item\'s movement class.'),
          b('Targets & Velocity', 'Click **Targets & Velocity** to set the alert thresholds.'),
          b('Bulk Classifier', 'Click **Bulk Classifier** to classify many items at once.'),
        ],
      },
      {
        open: 'Targets & Velocity', crop: 'dialog',
        markers: [
          t('FAST Movement Tier', 'Each tier (**FAST**, **MEDIUM**, **SLOW**) has its own settings.'),
          f('Buffer Target', 'Set the **Buffer Target** days. Coverage at or below this raises a Low Coverage alert.'),
          f('Actual Velocity Cutoff', 'Set the daily usage (ADU) at which the system puts an item in this tier.'),
          { target: { dialogButton: 'Save Settings' }, text: 'Click **Save Settings**.' },
        ],
      },
      {
        open: 'Bulk Classifier', crop: 'dialog',
        markers: [
          f('Scope Branch', 'Choose the branch.'),
          t('Product Catalog', 'Drag products from the **Product Catalog** into a column, or tick them and use the **F**, **M** or **S** buttons on each card.'),
          t('FAST Movement', 'The columns show each class and its target days.'),
          { target: { dialogButton: 'Save & Apply All Changes' }, text: 'Click **Save & Apply All Changes**. **Reset Board** discards them.' },
        ],
      },
    ],
  },
  page({
    id: 'compare-usage', title: 'Compare theoretical and actual usage', topic: ['store-inventory', 'theoretical-vs-actual'],
    route: 'inventory/variance', navigate: 'Inventory Maintenance › Store Inventory › Theo. Usage Vs Actual Usage',
    markers: [
      sel('p-dropdown', 'Choose the **Branch**.', 0),
      sel('p-dropdown', 'Choose a **Period**, or set a **Date Range**.', 1),
      b('Apply', 'Click **Apply**.'),
      t('Actual Usage', 'Compare **Actual Usage** with **Theoretical Usage**. Scroll right for **Total Variance**.'),
      b('Export Excel', 'Click **Export Excel** to download.'),
    ],
  }),
];

/** Single page-level shot. */
function page(g: { id: string; title: string; topic: [string, string]; route: string; navigate: string; markers: Marker[]; tip?: string }): Guide {
  return { id: g.id, title: g.title, topic: g.topic, route: g.route, navigate: g.navigate, tip: g.tip, shots: [{ markers: g.markers }] };
}

export function guidesFor(chapterId: string, topicId: string): Guide[] {
  return GUIDES.filter(g => g.topic[0] === chapterId && g.topic[1] === topicId);
}

export function guideImage(g: Guide, shotIndex: number): string {
  return `guides/${g.id}-${shotIndex + 1}.jpg`;
}
