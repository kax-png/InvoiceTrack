import { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "invoicetrack-app-v1";
const accountantOptions = [
  "John Kamau",
  "Mary Wanjiku",
  "Peter Otieno",
  "Grace Njeri",
];

const adminUser = "Admin";
const adminPassword = "admin123";

const accountantPasswords = {
  "John Kamau": "john123",
  "Mary Wanjiku": "mary123",
  "Peter Otieno": "peter123",
  "Grace Njeri": "grace123",
};

const defaultEmployeePasswords = accountantPasswords;

const createDefaultTasks = () => ({
  "John Kamau": [
    { id: "jk-1", text: "Review pending invoices", done: false, notes: "Check approvals and chase missing docs." },
    { id: "jk-2", text: "Submit reconciliations", done: true, notes: "Uploaded to the finance folder." },
  ],
  "Mary Wanjiku": [
    { id: "mw-1", text: "Verify supplier totals", done: false, notes: "Confirm amounts with vendor records." },
    { id: "mw-2", text: "Follow up on late payments", done: false, notes: "Call customers with overdue balances." },
  ],
  "Peter Otieno": [
    { id: "po-1", text: "Match payment receipts", done: false, notes: "Link bank entries to all recent claims." },
    { id: "po-2", text: "Prepare VAT summary", done: false, notes: "Review last week's submissions." },
  ],
  "Grace Njeri": [
    { id: "gn-1", text: "Update expense logs", done: true, notes: "Everything synced for the month." },
    { id: "gn-2", text: "Check office reimbursements", done: false, notes: "Review outstanding receipts." },
  ],
});

const loadStoredState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return {
        invoices: initialInvoices,
        employees: accountantOptions,
        employeePasswords: defaultEmployeePasswords,
        accountantStatus: {
          "John Kamau": true,
          "Mary Wanjiku": true,
          "Peter Otieno": false,
          "Grace Njeri": true,
        },
        tasksByAccountant: createDefaultTasks(),
      };
    }

    const parsed = JSON.parse(saved);

    return {
      invoices: parsed.invoices ?? initialInvoices,
      employees: parsed.employees ?? accountantOptions,
      employeePasswords: {
        ...defaultEmployeePasswords,
        ...(parsed.employeePasswords ?? {}),
      },
      accountantStatus: {
        "John Kamau": true,
        "Mary Wanjiku": true,
        "Peter Otieno": false,
        "Grace Njeri": true,
        ...(parsed.accountantStatus ?? {}),
      },
      tasksByAccountant: {
        ...createDefaultTasks(),
        ...(parsed.tasksByAccountant ?? {}),
      },
    };
  } catch {
    return {
      invoices: initialInvoices,
      employees: accountantOptions,
      employeePasswords: defaultEmployeePasswords,
      accountantStatus: {
        "John Kamau": true,
        "Mary Wanjiku": true,
        "Peter Otieno": false,
        "Grace Njeri": true,
      },
      tasksByAccountant: createDefaultTasks(),
    };
  }
};

const getRelativeDate = (dayOffset, hour = 9, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const toLocalDateString = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const getRelativeDateOnly = (dayOffset) => {
  const date = new Date();
  date.setDate(date.getDate() + dayOffset);
  return toLocalDateString(date);
};

const getMonthOffsetDate = (monthOffset, day, hour = 9, minute = 0) => {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDay));
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

const getMonthOffsetDateOnly = (monthOffset, day) => {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDay));
  return toLocalDateString(date);
};

const initialInvoices = [
  {
    id: 1,
    orderNumber: "ORD-1001",
    invoiceNumber: "10482",
    company: "Safeline Supplies Ltd",
    accountant: "John Kamau",
    amount: 84500,
    status: "Processed",
    createdAt: getRelativeDate(-4, 8, 10),
    processedAt: getRelativeDate(-4, 8, 12),
    dueDate: getRelativeDateOnly(3),
  },
  {
    id: 2,
    orderNumber: "ORD-1002",
    invoiceNumber: "10481",
    company: "BuildTech Kenya",
    accountant: "Mary Wanjiku",
    amount: 126000,
    status: "Pending",
    createdAt: getRelativeDate(-2, 9),
    processedAt: "",
    dueDate: getRelativeDateOnly(1),
  },
  {
    id: 3,
    orderNumber: "ORD-1003",
    invoiceNumber: "10480",
    company: "East Africa Office Ltd",
    accountant: "Peter Otieno",
    amount: 42750,
    status: "Processed",
    createdAt: getRelativeDate(-3, 14, 30),
    processedAt: getRelativeDate(-3, 15),
    dueDate: getRelativeDateOnly(2),
  },
  {
    id: 4,
    orderNumber: "ORD-1004",
    invoiceNumber: "10479",
    company: "Nairobi Print House",
    accountant: "Grace Njeri",
    amount: 69200,
    status: "Pending",
    createdAt: getRelativeDate(-1, 10, 35),
    processedAt: "",
    dueDate: getRelativeDateOnly(4),
  },
];

const practiceMonthInvoices = [
  {
    id: "practice-1",
    orderNumber: "PRACTICE-001",
    invoiceNumber: "P-2001",
    company: "Practice Supplies Ltd",
    accountant: "John Kamau",
    amount: 54000,
    status: "Processed",
    createdAt: getMonthOffsetDate(-1, 6, 8, 20),
    processedAt: getMonthOffsetDate(-1, 6, 10, 5),
    dueDate: getMonthOffsetDateOnly(-1, 13),
  },
  {
    id: "practice-2",
    orderNumber: "PRACTICE-002",
    invoiceNumber: "P-2002",
    company: "Practice Builders Kenya",
    accountant: "Mary Wanjiku",
    amount: 78000,
    status: "Processed",
    createdAt: getMonthOffsetDate(-1, 12, 9, 10),
    processedAt: getMonthOffsetDate(-1, 12, 12, 40),
    dueDate: getMonthOffsetDateOnly(-1, 19),
  },
  {
    id: "practice-3",
    orderNumber: "PRACTICE-003",
    invoiceNumber: "P-2003",
    company: "Practice Office Works",
    accountant: "Peter Otieno",
    amount: 46500,
    status: "Pending",
    createdAt: getMonthOffsetDate(-1, 20, 13, 25),
    processedAt: "",
    dueDate: getMonthOffsetDateOnly(-1, 27),
  },
  {
    id: "practice-4",
    orderNumber: "PRACTICE-004",
    invoiceNumber: "P-2004",
    company: "Practice Print House",
    accountant: "Grace Njeri",
    amount: 62500,
    status: "Processed",
    createdAt: getMonthOffsetDate(-1, 25, 11),
    processedAt: getMonthOffsetDate(-1, 25, 11, 50),
    dueDate: getMonthOffsetDateOnly(-1, 28),
  },
];

const formatMoney = (value) => `KSh ${Number(value).toLocaleString()}`;

const Icon = ({ name, size = 18 }) => {
  const paths = {
    dashboard: (
      <>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </>
    ),
    invoice: (
      <>
        <path d="M7 3.75h7.5L19 8.25v12H7z" />
        <path d="M14 3.75v4.5h5M10 13h6M10 16.5h6" />
      </>
    ),
    team: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19v-1.5A4.5 4.5 0 0 1 8 13h2a4.5 4.5 0 0 1 4.5 4.5V19zM16 5.2a3 3 0 0 1 0 5.6M17 13.2a4.4 4.4 0 0 1 3.5 4.3V19" />
      </>
    ),
    report: (
      <>
        <path d="M4 20V4M4 20h17" />
        <path d="M7.5 16v-4M12 16V8M16.5 16v-7" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3H3.7a1.8 1.8 0 1 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 1 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3z" />
      </>
    ),
    spark: <path d="m12 2.8 1.8 6.1 6.1 1.8-6.1 1.8-1.8 6.1-1.8-6.1-6.1-1.8 6.1-1.8z" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12.5 4.2 4.2L19 7" />,
    upload: <path d="M12 16V4m-4.5 4.5L12 4l4.5 4.5M5 15.5v4h14v-4" />,
    bell: <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
};

const formatOrderNumber = (value, fallbackId) => {
  const orderNumber = String(value ?? `ORD-${fallbackId ?? ""}`).trim();
  if (/^order no\b/i.test(orderNumber)) return orderNumber;
  if (/^ord-/i.test(orderNumber)) return `Order No ${orderNumber.slice(4)}`;
  return `Order No ${orderNumber}`;
};

const getPaymentStatus = (invoice) => invoice.paymentStatus ?? (invoice.status === "Processed" ? "Paid" : "Pending");

const getMonthRange = (date) => ({
  start: new Date(date.getFullYear(), date.getMonth(), 1),
  end: new Date(date.getFullYear(), date.getMonth() + 1, 1),
});

const getMonthChange = (currentValue, previousValue) => {
  if (previousValue === 0) {
    return currentValue === 0 ? "0%" : "New";
  }

  const percentage = Math.round(((currentValue - previousValue) / previousValue) * 100);
  return `${percentage > 0 ? "+" : ""}${percentage}%`;
};

const formatDuration = (minutes) => {
  if (!Number.isFinite(minutes) || minutes < 0) return "—";

  const roundedMinutes = Math.round(minutes);
  const hours = Math.floor(roundedMinutes / 60);
  const remainingMinutes = roundedMinutes % 60;

  if (hours === 0) return `${remainingMinutes}m`;
  return `${hours}h ${String(remainingMinutes).padStart(2, "0")}m`;
};

const formatRelativeTime = (dateValue) => {
  if (!dateValue) return "just now";

  const target = new Date(dateValue);
  const diffMinutes = Math.max(1, Math.round((Date.now() - target.getTime()) / 60000));

  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;

  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
};

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [currentUser, setCurrentUser] = useState(() => localStorage.getItem("invoicetrack-current-user"));
  const [loginForm, setLoginForm] = useState({
    name: accountantOptions[0],
    password: "",
  });
  const [invoices, setInvoices] = useState(() => loadStoredState().invoices);
  const [employees, setEmployees] = useState(() => loadStoredState().employees);
  const [employeePasswords, setEmployeePasswords] = useState(() => loadStoredState().employeePasswords);
  const [showForm, setShowForm] = useState(false);
  const [accountantStatus, setAccountantStatus] = useState(() => loadStoredState().accountantStatus);
  const [tasksByAccountant, setTasksByAccountant] = useState(() => loadStoredState().tasksByAccountant);
  const [taskDrafts, setTaskDrafts] = useState({});
  const [employeeForm, setEmployeeForm] = useState({ name: "", password: "" });
  const [formData, setFormData] = useState({
    orderNumber: "",
    invoiceNumber: "",
    company: "",
    accountant: accountantOptions[0],
    amount: "",
  });

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ invoices, employees, employeePasswords, accountantStatus, tasksByAccountant }),
    );
  }, [invoices, employees, employeePasswords, accountantStatus, tasksByAccountant]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("invoicetrack-current-user", currentUser);
    } else {
      localStorage.removeItem("invoicetrack-current-user");
    }
  }, [currentUser]);

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = getMonthRange(now);
    const previousMonth = getMonthRange(new Date(now.getFullYear(), now.getMonth() - 1, 1));
    const currentInvoices = invoices.filter((invoice) => {
      const createdAt = new Date(invoice.createdAt);
      return createdAt >= currentMonth.start && createdAt < currentMonth.end;
    });
    const previousInvoices = invoices.filter((invoice) => {
      const createdAt = new Date(invoice.createdAt);
      return createdAt >= previousMonth.start && createdAt < previousMonth.end;
    });
    const getCounts = (monthInvoices) => {
      const processed = monthInvoices.filter((invoice) => invoice.status === "Processed").length;
      return {
        total: monthInvoices.length,
        processed,
        pending: monthInvoices.length - processed,
        overdue: monthInvoices.filter((invoice) => {
          if (invoice.status === "Processed") return false;
          return new Date(invoice.dueDate) < now;
        }).length,
      };
    };
    const current = getCounts(currentInvoices);
    const previous = getCounts(previousInvoices);

    return [
      {
        title: "Total Invoices",
        value: String(current.total),
        change: getMonthChange(current.total, previous.total),
        description: "vs last month",
      },
      {
        title: "Processed",
        value: String(current.processed),
        change: getMonthChange(current.processed, previous.processed),
        description: "vs last month",
      },
      {
        title: "Pending",
        value: String(current.pending),
        change: getMonthChange(current.pending, previous.pending),
        description: "vs last month",
      },
      {
        title: "Overdue",
        value: String(current.overdue),
        change: getMonthChange(current.overdue, previous.overdue),
        description: "vs last month",
      },
    ];
  }, [invoices]);

  const accountants = useMemo(() => {
    return employees.map((name) => {
      const personInvoices = invoices.filter((invoice) => invoice.accountant === name);
      const processedInvoices = personInvoices.filter(
        (invoice) => invoice.status === "Processed" && invoice.processedAt && invoice.createdAt,
      );
      const processed = processedInvoices.length;
      const pending = personInvoices.filter((invoice) => invoice.status === "Pending").length;
      const performance = personInvoices.length ? Math.round((processed / personInvoices.length) * 100) : 0;
      const averageMinutes = processedInvoices.length
        ? processedInvoices.reduce(
            (total, invoice) =>
              total + (new Date(invoice.processedAt).getTime() - new Date(invoice.createdAt).getTime()) / 60000,
            0,
          ) / processedInvoices.length
        : NaN;
      const initials = name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

      return {
        name,
        initials,
        processed,
        pending,
        performance,
        avgTime: formatDuration(averageMinutes),
      };
    });
  }, [employees, invoices]);

  const recentActivity = useMemo(() => {
    return [...invoices]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 4)
      .map((invoice) => ({
        id: invoice.id,
        message:
          invoice.status === "Processed"
            ? `${invoice.accountant.split(" ")[0]} processed Invoice #${invoice.invoiceNumber}`
            : `${invoice.accountant.split(" ")[0]} uploaded Invoice #${invoice.invoiceNumber}`,
        time: formatRelativeTime(invoice.status === "Processed" ? invoice.processedAt : invoice.createdAt),
        type: invoice.status === "Processed" ? "processed" : "uploaded",
      }));
  }, [invoices]);

  const totalRevenue = useMemo(
    () => invoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0),
    [invoices],
  );

  const visibleInvoices = useMemo(() => {
    if (!currentUser || currentUser === adminUser) return invoices;
    return invoices.filter((invoice) => invoice.accountant === currentUser);
  }, [currentUser, invoices]);

  const visibleStats = useMemo(() => {
    const targetInvoices = visibleInvoices;
    const total = targetInvoices.length;
    const processed = targetInvoices.filter((invoice) => invoice.status === "Processed").length;
    const pending = total - processed;
    const totalRevenueValue = targetInvoices.reduce((sum, invoice) => sum + Number(invoice.amount), 0);
    const performance = total ? Math.round((processed / total) * 100) : 0;
    const processedInvoices = targetInvoices.filter(
      (invoice) => invoice.status === "Processed" && invoice.processedAt && invoice.createdAt,
    );
    const averageMinutes = processedInvoices.length
      ? processedInvoices.reduce(
          (total, invoice) =>
            total + (new Date(invoice.processedAt).getTime() - new Date(invoice.createdAt).getTime()) / 60000,
          0,
        ) / processedInvoices.length
      : NaN;

    return {
      total,
      processed,
      pending,
      totalRevenueValue,
      performance,
      avgTime: formatDuration(averageMinutes),
    };
  }, [visibleInvoices]);

  const nextActionInvoice = visibleInvoices.find((invoice) => getPaymentStatus(invoice) !== "Paid")
    ?? visibleInvoices.find((invoice) => invoice.status === "Pending");

  const handleNextAction = () => {
    if (!nextActionInvoice) {
      setActivePage("Invoices");
    } else if (currentUser === adminUser && getPaymentStatus(nextActionInvoice) !== "Paid") {
      handleMarkInvoicePaid(nextActionInvoice.id);
    } else if (currentUser === adminUser && nextActionInvoice.status === "Pending") {
      handleProcessInvoice(nextActionInvoice.id);
    } else {
      setActivePage("Invoices");
    }
  };

  const handleLogin = (event) => {
    event.preventDefault();

    const selectedName = loginForm.name;
    const enteredPassword = loginForm.password.trim();

    if (selectedName === adminUser && enteredPassword === adminPassword) {
      setCurrentUser(adminUser);
      setActivePage("Dashboard");
      return;
    }

    if (employeePasswords[selectedName] === enteredPassword) {
      setCurrentUser(selectedName);
      setActivePage("Dashboard");
      return;
    }

    alert("Invalid password. Please use the correct accountant or admin password.");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginForm({ name: accountantOptions[0], password: "" });
    setActivePage("Dashboard");
  };

  const handleEmployeeFormChange = (event) => {
    const { name, value } = event.target;
    setEmployeeForm((current) => ({ ...current, [name]: value }));
  };

  const handleAddEmployee = (event) => {
    event.preventDefault();

    const name = employeeForm.name.trim();
    const password = employeeForm.password.trim();

    if (!name || !password || employees.some((employee) => employee.toLowerCase() === name.toLowerCase())) {
      return;
    }

    setEmployees((current) => [...current, name]);
    setEmployeePasswords((current) => ({ ...current, [name]: password }));
    setAccountantStatus((current) => ({ ...current, [name]: false }));
    setTasksByAccountant((current) => ({ ...current, [name]: [] }));
    setEmployeeForm({ name: "", password: "" });
  };

  const handleRemoveEmployee = (name) => {
    if (!window.confirm(`Remove ${name} from the system? Their existing invoices will remain in the records.`)) {
      return;
    }

    setEmployees((current) => current.filter((employee) => employee !== name));
    setEmployeePasswords((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
    setAccountantStatus((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
    setTasksByAccountant((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });

    if (formData.accountant === name) {
      setFormData((current) => ({ ...current, accountant: employees.find((employee) => employee !== name) ?? "" }));
    }
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleAddInvoice = (event) => {
    event.preventDefault();

    const orderNumber = formatOrderNumber(formData.orderNumber);
    const invoiceNumber = formData.invoiceNumber.trim();
    const company = formData.company.trim();
    const amount = Number(formData.amount);

    if (!orderNumber || !invoiceNumber || !company || !formData.accountant || !amount || amount <= 0) {
      return;
    }

    if (invoices.some((invoice) => formatOrderNumber(invoice.orderNumber, invoice.id).toLowerCase() === orderNumber.toLowerCase())) {
      alert("That order number already exists. Please use a unique order number.");
      return;
    }

    const newInvoice = {
      id: Date.now(),
      orderNumber,
      invoiceNumber,
      company,
      accountant: formData.accountant,
      amount,
      status: "Pending",
      paymentStatus: "Pending",
      paymentDate: "",
      createdAt: new Date().toISOString(),
      processedAt: "",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString().slice(0, 10),
    };

    setInvoices((current) => [newInvoice, ...current]);
    setFormData({
      orderNumber: "",
      invoiceNumber: "",
      company: "",
      accountant: accountantOptions[0],
      amount: "",
    });
    setShowForm(false);
    setActivePage("Dashboard");
  };

  const handleLoadPracticeData = () => {
    setInvoices((current) => {
      const existingIds = new Set(current.map((invoice) => invoice.id));
      const newPracticeInvoices = practiceMonthInvoices.filter((invoice) => !existingIds.has(invoice.id));
      return [...current, ...newPracticeInvoices];
    });
    setActivePage("Dashboard");
  };

  const handleProcessInvoice = (id) => {
    if (currentUser !== adminUser) return;

    const invoice = invoices.find((item) => item.id === id);
    if (!invoice || getPaymentStatus(invoice) !== "Paid") {
      alert("Record the company payment before processing this invoice.");
      return;
    }

    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === id
          ? {
              ...invoice,
              status: "Processed",
              processedAt: new Date().toISOString(),
            }
          : invoice,
      ),
    );
  };

  const handleMarkInvoicePaid = (id) => {
    if (currentUser !== adminUser) return;

    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === id
          ? {
              ...invoice,
              paymentStatus: "Paid",
              paymentDate: new Date().toISOString(),
            }
          : invoice,
      ),
    );
  };

  const toggleAccountantStatus = (name) => {
    setAccountantStatus((current) => ({
      ...current,
      [name]: !current[name],
    }));
  };

  const toggleTask = (accountantName, taskId) => {
    setTasksByAccountant((current) => ({
      ...current,
      [accountantName]: (current[accountantName] ?? []).map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    }));
  };

  const updateTaskNote = (accountantName, taskId, notes) => {
    setTasksByAccountant((current) => ({
      ...current,
      [accountantName]: (current[accountantName] ?? []).map((task) =>
        task.id === taskId ? { ...task, notes } : task,
      ),
    }));
  };

  const addTask = (accountantName) => {
    const value = (taskDrafts[accountantName] ?? "").trim();
    if (!value) return;

    const newTask = {
      id: `${accountantName.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}`,
      text: value,
      done: false,
      notes: "",
    };

    setTasksByAccountant((current) => ({
      ...current,
      [accountantName]: [...(current[accountantName] ?? []), newTask],
    }));

    setTaskDrafts((current) => ({
      ...current,
      [accountantName]: "",
    }));
  };

  const renderInvoiceRows = (items) =>
    items.map((invoice) => (
      <tr key={invoice.id}>
        <td data-label="Order">
          <strong>{formatOrderNumber(invoice.orderNumber, invoice.id)}</strong>
        </td>
        <td data-label="Invoice">
          <strong>#{invoice.invoiceNumber}</strong>
        </td>
        <td data-label="Company">{invoice.company}</td>
        <td data-label="Amount">{formatMoney(invoice.amount)}</td>
        {currentUser === adminUser && <td data-label="Assigned to">{invoice.accountant}</td>}
        <td data-label="Status">
          <span className={`badge ${invoice.status === "Processed" ? "processed" : "pending"}`}>
            {invoice.status}
          </span>
        </td>
        <td data-label="Payment">
          <span className={`badge ${getPaymentStatus(invoice) === "Paid" ? "processed" : "pending"}`}>
            {getPaymentStatus(invoice) === "Paid" ? "Paid" : "Unpaid"}
          </span>
        </td>
        <td data-label="Action" className="invoice-action-cell">
          {getPaymentStatus(invoice) !== "Paid" && currentUser === adminUser ? (
            <button className="process-button" onClick={() => handleMarkInvoicePaid(invoice.id)}>
              Mark paid
            </button>
          ) : invoice.status === "Pending" && currentUser === adminUser ? (
            <button className="process-button" onClick={() => handleProcessInvoice(invoice.id)}>
              Process
            </button>
          ) : invoice.status === "Pending" ? (
            <span className="pending-text">
              {getPaymentStatus(invoice) === "Paid" ? "Awaiting admin processing" : "Awaiting payment"}
            </span>
          ) : (
            <span className="done-text">Completed {formatRelativeTime(invoice.processedAt)}</span>
          )}
        </td>
      </tr>
    ));

  const navItems = currentUser === adminUser
    ? ["Dashboard", "Invoices", "Team", "Reports", "Settings"]
    : ["Dashboard", "Invoices", "Team"];

  if (!currentUser) {
    return (
      <div className="login-shell">
        <form className="login-card" onSubmit={handleLogin}>
          <div className="login-header">
            <div className="brand-icon large">i</div>
            <h1>InvoiceTrack</h1>
          </div>

          <h2>Your finance, in sync.</h2>
          <p className="login-subtitle">Sign in to pick up where your team left off.</p>

          <label>
            Workspace
            <select
              value={loginForm.name}
              onChange={(event) => setLoginForm((current) => ({ ...current, name: event.target.value }))}
            >
              <option value={adminUser}>{adminUser}</option>
              {employees.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Password
            <input
              type="password"
              value={loginForm.password}
              onChange={(event) => setLoginForm((current) => ({ ...current, password: event.target.value }))}
              placeholder="Enter password"
            />
          </label>

          <div className="login-hints">
            <span>Demo passwords:</span>
            <small>Admin: admin123 | Accounts: john123, mary123, peter123, grace123</small>
          </div>

          <button type="submit" className="add-button login-button">
            Enter workspace
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">i</div>
          <div>
            <h2>InvoiceTrack</h2>
            <span>Team workspace</span>
          </div>
        </div>

        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item}
              className={activePage === item ? "nav-item active" : "nav-item"}
              onClick={() => setActivePage(item)}
              aria-current={activePage === item ? "page" : undefined}
            >
              <span className="nav-icon">
                <Icon name={item === "Dashboard" ? "dashboard" : item === "Invoices" ? "invoice" : item === "Team" ? "team" : item === "Reports" ? "report" : "settings"} />
              </span>
              <span className="nav-label">{item}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-box">
            <strong>Keep the team in sync</strong>
            <p>Clear payment and invoice statuses make the next handoff easier.</p>
          </div>

          <div className="user-profile">
            <div className="avatar">{currentUser.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>
            <div>
              <strong>{currentUser}</strong>
              <span>{currentUser === adminUser ? "Administrator" : "Accountant"}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>
              {activePage === "Dashboard"
                ? "Your team's work, all in one place."
                : activePage === "Invoices"
                  ? "Follow each invoice from arrival to done."
                  : activePage === "Team"
                    ? "People, progress, and the next handoff."
                    : activePage === "Reports"
                      ? "A clear view of your finance activity."
                      : "Keep your workspace up to date."}
            </p>
          </div>

          <div className="top-actions">
            {currentUser === adminUser && (
              <button className="add-button" onClick={() => setShowForm(true)}>
                + Add Invoice
              </button>
            )}
            <button className="secondary-button logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>

        {showForm && (
          <div className="modal-backdrop" onClick={() => setShowForm(false)}>
            <form className="invoice-form" onClick={(event) => event.stopPropagation()} onSubmit={handleAddInvoice}>
              <div className="form-header">
                <div>
                  <h2>Add Invoice</h2>
                  <p>Enter invoice details to load it into the tracker.</p>
                </div>
                <button type="button" className="close-button" onClick={() => setShowForm(false)}>
                  <Icon name="close" size={17} />
                </button>
              </div>

              <div className="field-row">
                <label>
                  Order No
                  <input
                    type="text"
                    name="orderNumber"
                    value={formData.orderNumber}
                    onChange={handleFieldChange}
                    placeholder="1005"
                  />
                </label>

                <label>
                  Invoice number
                  <input
                    type="text"
                    name="invoiceNumber"
                    value={formData.invoiceNumber}
                    onChange={handleFieldChange}
                    placeholder="10483"
                  />
                </label>

                <label>
                  Amount (KSh)
                  <input
                    type="number"
                    name="amount"
                    min="1"
                    value={formData.amount}
                    onChange={handleFieldChange}
                    placeholder="250000"
                  />
                </label>
              </div>

              <div className="field-row">
                <label className="wide">
                  Company
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFieldChange}
                    placeholder="Acme Supplies"
                  />
                </label>
              </div>

              <div className="field-row">
                <label className="wide">
                  Assigned to
                  <select name="accountant" value={formData.accountant} onChange={handleFieldChange}>
                    {employees.map((person) => (
                      <option key={person} value={person}>
                        {person}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="add-button small">
                  Save invoice
                </button>
              </div>
            </form>
          </div>
        )}

        {activePage === "Dashboard" && (
          <div className="dashboard">
            <section className="dashboard-hero">
              <div className="hero-copy">
                <p className="hero-date">
                  {new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(new Date())}
                </p>
                <h2>{currentUser === adminUser ? "Hello, team." : `Hello, ${currentUser.split(" ")[0]}.`}</h2>
                <p>
                  {currentUser === adminUser
                    ? "A good day to keep every invoice moving."
                    : "Your invoices and tasks are right where you need them."}
                </p>
                {currentUser === adminUser && (
                  <div className="hero-team">
                    <div className="team-stack" aria-hidden="true">
                      {accountants.slice(0, 4).map((person) => (
                        <span className="team-stack-avatar" key={person.name}>{person.initials}</span>
                      ))}
                    </div>
                    <span>{accountants.length} teammates in the loop</span>
                  </div>
                )}
              </div>
              <div className="hero-orbit" aria-hidden="true">
                <span className="orbit orbit-one" />
                <span className="orbit orbit-two" />
                <span className="orbit-dot orbit-dot-one" />
                <span className="orbit-dot orbit-dot-two" />
                <div className="orbit-center"><Icon name="spark" size={28} /></div>
              </div>
            </section>

            <section className="focus-card" aria-label="Next invoice action">
              <div className="focus-icon"><Icon name={nextActionInvoice ? "invoice" : "check"} size={22} /></div>
              <div className="focus-copy">
                <span className="focus-label">Next up</span>
                <h2>
                  {nextActionInvoice
                    ? `${formatOrderNumber(nextActionInvoice.orderNumber, nextActionInvoice.id)} · #${nextActionInvoice.invoiceNumber}`
                    : "You're all caught up"}
                </h2>
                <p>
                  {nextActionInvoice
                    ? `${nextActionInvoice.company} · ${formatMoney(nextActionInvoice.amount)}`
                    : "No open invoices need your attention right now."}
                </p>
                {nextActionInvoice && (
                  <span className="focus-due">Due {new Date(`${nextActionInvoice.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
                )}
              </div>
              <button className="focus-action" onClick={handleNextAction}>
                {!nextActionInvoice
                  ? "Review invoices"
                  : currentUser === adminUser
                    ? getPaymentStatus(nextActionInvoice) === "Paid" ? "Process invoice" : "Record payment"
                    : "View my invoices"}
                <Icon name="arrow" size={17} />
              </button>
            </section>

            {!currentUser || currentUser === adminUser ? (
              <>
                <div className="section-heading">
                  <h2>Month at a glance</h2>
                  <p>Compared with the previous month</p>
                </div>
                <section className="stats-grid">
                  {stats.map((stat) => (
                    <div className="stat-card" key={stat.title}>
                      <div className="stat-top"><span>{stat.title}</span></div>
                      <div className="stat-value">{stat.value}</div>
                      <div className={`stat-change ${stat.change.startsWith("-") ? "negative" : ""}`}>
                        <strong>{stat.change}</strong>
                        <span>{stat.description}</span>
                      </div>
                    </div>
                  ))}
                </section>
              </>
            ) : (
              <>
              <div className="section-heading">
                <h2>Your workload</h2>
                <p>A quick look at your assigned invoices</p>
              </div>
              <section className="stats-grid personal-stats-grid">
                <div className="stat-card">
                  <div className="stat-top">
                    <span>My Invoices</span>
                  </div>
                  <div className="stat-value">{visibleStats.total}</div>
                  <div className="stat-change">
                    <strong>{visibleStats.processed}</strong>
                    <span>processed</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Pending</span>
                  </div>
                  <div className="stat-value">{visibleStats.pending}</div>
                  <div className="stat-change">
                    <strong>{visibleStats.total - visibleStats.pending}</strong>
                    <span>done</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Revenue</span>
                  </div>
                  <div className="stat-value">{formatMoney(visibleStats.totalRevenueValue)}</div>
                  <div className="stat-change">
                    <strong>{visibleStats.processed}</strong>
                    <span>processed items</span>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-top">
                    <span>Performance</span>
                  </div>
                  <div className="stat-value">{visibleStats.performance}%</div>
                  <div className="stat-change">
                    <strong>{visibleStats.processed}</strong>
                    <span>of {visibleStats.total} processed</span>
                  </div>
                </div>
              </section>
              </>
            )}

            {!currentUser || currentUser === adminUser ? (
              <section className="content-grid">
                <div className="panel performance-panel">
                  <div className="panel-header">
                    <div>
                      <h2>Team pulse</h2>
                      <p>Who's carrying the work, and what still needs a hand?</p>
                    </div>

                    <button className="view-button" onClick={() => setActivePage("Reports")}>
                      View report <Icon name="arrow" size={15} />
                    </button>
                  </div>

                  <div className="accountant-list">
                    {accountants.map((person) => (
                      <div className="accountant" key={person.name}>
                        <div className="person">
                          <div className="person-avatar">{person.initials}</div>
                          <div>
                            <strong>{person.name}</strong>
                            <span>Accountant</span>
                          </div>
                        </div>

                        <div className="metric">
                          <strong>{person.processed}</strong>
                          <span>Processed</span>
                        </div>

                        <div className="metric">
                          <strong>{person.pending}</strong>
                          <span>Pending</span>
                        </div>

                        <div className="metric">
                          <strong>{person.performance}%</strong>
                          <span>Performance</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="panel activity-panel">
                  <div className="panel-header">
                    <div>
                      <h2>Recent Activity</h2>
                      <p>Latest actions in your finance department.</p>
                    </div>
                  </div>

                  <div className="activity-list">
                    {recentActivity.map((activity) => (
                      <div className="activity" key={activity.id + activity.type}>
                        <div className={`activity-icon ${activity.type}`}>
                          <Icon name={activity.type === "processed" ? "check" : "upload"} size={15} />
                        </div>
                        <div>
                          <strong>{activity.message}</strong>
                          <span>{activity.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ) : (
              <section className="content-grid">
                <div className="panel performance-panel">
                  <div className="panel-header">
                    <div>
                      <h2>My workload</h2>
                      <p>Your invoices and processing progress.</p>
                    </div>
                  </div>

                  <div className="accountant-list">
                    <div className="accountant personal-summary-row">
                      <div className="person">
                        <div className="person-avatar">{currentUser.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>
                        <div>
                          <strong>{currentUser}</strong>
                          <span>Accountant</span>
                        </div>
                      </div>

                      <div className="metric">
                        <strong>{visibleStats.processed}</strong>
                        <span>Processed</span>
                      </div>

                      <div className="metric">
                        <strong>{visibleStats.pending}</strong>
                        <span>Pending</span>
                      </div>

                      <div className="metric">
                        <strong>{formatMoney(visibleStats.totalRevenueValue)}</strong>
                        <span>Revenue</span>
                      </div>

                      <div className="metric">
                        <strong>{visibleStats.performance}%</strong>
                        <span>Performance</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="panel activity-panel">
                  <div className="panel-header">
                    <div>
                      <h2>My recent activity</h2>
                      <p>Latest invoice updates assigned to you.</p>
                    </div>
                  </div>

                  <div className="activity-list">
                    {visibleInvoices.slice(0, 4).map((invoice) => (
                      <div className="activity" key={invoice.id}>
                        <div className={`activity-icon ${invoice.status === "Processed" ? "processed" : "uploaded"}`}>
                          <Icon name={invoice.status === "Processed" ? "check" : "upload"} size={15} />
                        </div>
                        <div>
                          <strong>
                            {invoice.status === "Processed" ? "Processed" : "Pending"} {formatOrderNumber(invoice.orderNumber, invoice.id)} · Invoice #{invoice.invoiceNumber}
                          </strong>
                          <span>{formatRelativeTime(invoice.status === "Processed" ? invoice.processedAt : invoice.createdAt)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {!currentUser || currentUser === adminUser ? (
              <section className="panel invoices-panel">
                <div className="panel-header">
                  <div>
                    <h2>Recent Invoices</h2>
                    <p>Latest invoices received by your company.</p>
                  </div>

                  <button className="view-button" onClick={() => setActivePage("Invoices")}>
                    View all <Icon name="arrow" size={15} />
                  </button>
                </div>

                <table>
                  <thead>
                    <tr>
                        <th>Order</th>
                      <th>Invoice</th>
                      <th>Company</th>
                      <th>Amount</th>
                      <th>Assigned to</th>
                      <th>Status</th>
                      <th>Payment</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>{renderInvoiceRows(invoices.slice(0, 4))}</tbody>
                </table>
              </section>
            ) : (
              <section className="panel invoices-panel">
                <div className="panel-header">
                  <div>
                    <h2>My assigned invoices</h2>
                    <p>Only your allocated invoices are listed here.</p>
                  </div>
                </div>

                <table>
                  <thead>
                    <tr>
                        <th>Order</th>
                      <th>Invoice</th>
                      <th>Company</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Payment</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>{renderInvoiceRows(visibleInvoices)}</tbody>
                </table>
              </section>
            )}
          </div>
        )}

        {activePage === "Invoices" && (
          <div className="panel invoices-manager">
            <div className="panel-header">
              <div>
                <h2>{currentUser === adminUser ? "Invoice Register" : "My Invoice Register"}</h2>
                <p>
                  {currentUser === adminUser
                    ? "Manage every invoice from one workspace."
                    : "Only invoices assigned to you are visible here."}
                </p>
              </div>

              {currentUser === adminUser && (
                <button className="add-button small" onClick={() => setShowForm(true)}>
                  + Add Invoice
                </button>
              )}
            </div>

            <table>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Invoice</th>
                  <th>Company</th>
                  <th>Amount</th>
                  {currentUser === adminUser && <th>Assigned to</th>}
                  <th>Status</th>
                  <th>Payment</th>
                  {currentUser === adminUser && <th>Action</th>}
                </tr>
              </thead>
              <tbody>
                {currentUser === adminUser
                  ? renderInvoiceRows(invoices)
                  : renderInvoiceRows(visibleInvoices)}
              </tbody>
            </table>
          </div>
        )}

        {activePage === "Team" && (
          <>
            {currentUser !== adminUser && currentUser ? (
              <div className="panel accountant-dashboard-panel">
                <div className="panel-header">
                  <div>
                    <h2>My work dashboard</h2>
                    <p>View your own completion status, tasks, and invoice workload.</p>
                  </div>
                </div>

                <div className="accountant-status-list">
                  {(() => {
                    const personName = currentUser;
                    const isDone = accountantStatus[personName];
                    const tasks = tasksByAccountant[personName] ?? [];
                    const person = accountants.find((entry) => entry.name === personName);

                    return (
                      <div className="accountant-status-card" key={personName}>
                        <div className="accountant-status-row">
                          <div className="person">
                            <div className="person-avatar">{person?.initials ?? personName.slice(0, 2).toUpperCase()}</div>
                            <div>
                              <strong>{personName}</strong>
                              <span>{person?.processed ?? 0} processed · {person?.pending ?? 0} pending</span>
                            </div>
                          </div>

                          <div className={`status-pill ${isDone ? "done" : "pending"}`}>
                            {isDone ? "Work done" : "Not done"}
                          </div>

                          <button
                            type="button"
                            className={`toggle-status ${isDone ? "active" : ""}`}
                            onClick={() => toggleAccountantStatus(personName)}
                          >
                            {isDone ? "Mark as pending" : "Mark as done"}
                          </button>
                        </div>

                        <div className="task-list">
                          {tasks.map((task) => (
                            <div className="task-item" key={task.id}>
                              <label className="task-check">
                                <input
                                  type="checkbox"
                                  checked={task.done}
                                  onChange={() => toggleTask(personName, task.id)}
                                />
                                <span className={task.done ? "task-complete" : ""}>{task.text}</span>
                              </label>

                              <textarea
                                value={task.notes}
                                onChange={(event) => updateTaskNote(personName, task.id, event.target.value)}
                                rows="2"
                                placeholder="Task notes"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="add-task-row">
                          <input
                            type="text"
                            value={taskDrafts[personName] ?? ""}
                            onChange={(event) =>
                              setTaskDrafts((current) => ({
                                ...current,
                                [personName]: event.target.value,
                              }))
                            }
                            placeholder="Add a task"
                          />
                          <button type="button" onClick={() => addTask(personName)}>
                            Add task
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            ) : (
              <div className="panel accountant-dashboard-panel">
                <div className="panel-header">
                  <div>
                    <h2>Accountant Dashboard</h2>
                    <p>Mark whether each team member has completed their work.</p>
                  </div>
                </div>

                <div className="accountant-status-list">
                  {accountants.map((person) => {
                    const isDone = accountantStatus[person.name];
                    const tasks = tasksByAccountant[person.name] ?? [];

                    return (
                      <div className="accountant-status-card" key={person.name}>
                        <div className="accountant-status-row">
                          <div className="person">
                            <div className="person-avatar">{person.initials}</div>
                            <div>
                              <strong>{person.name}</strong>
                              <span>{person.processed} processed · {person.pending} pending</span>
                            </div>
                          </div>

                          <div className={`status-pill ${isDone ? "done" : "pending"}`}>
                            {isDone ? "Work done" : "Not done"}
                          </div>

                          <button
                            type="button"
                            className={`toggle-status ${isDone ? "active" : ""}`}
                            onClick={() => toggleAccountantStatus(person.name)}
                          >
                            {isDone ? "Mark as pending" : "Mark as done"}
                          </button>
                        </div>

                        <div className="task-list">
                          {tasks.map((task) => (
                            <div className="task-item" key={task.id}>
                              <label className="task-check">
                                <input
                                  type="checkbox"
                                  checked={task.done}
                                  onChange={() => toggleTask(person.name, task.id)}
                                />
                                <span className={task.done ? "task-complete" : ""}>{task.text}</span>
                              </label>

                              <textarea
                                value={task.notes}
                                onChange={(event) => updateTaskNote(person.name, task.id, event.target.value)}
                                rows="2"
                                placeholder="Task notes"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="add-task-row">
                          <input
                            type="text"
                            value={taskDrafts[person.name] ?? ""}
                            onChange={(event) =>
                              setTaskDrafts((current) => ({
                                ...current,
                                [person.name]: event.target.value,
                              }))
                            }
                            placeholder="Add a task"
                          />
                          <button type="button" onClick={() => addTask(person.name)}>
                            Add task
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {!currentUser || currentUser === adminUser ? (
              <div className="summary-grid">
                {accountants.map((person) => (
                  <div className="summary-card" key={person.name}>
                    <div className="person-avatar large">{person.initials}</div>
                    <h3>{person.name}</h3>
                    <div className="summary-row">
                      <span>Processed</span>
                      <strong>{person.processed}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Pending</span>
                      <strong>{person.pending}</strong>
                    </div>
                    <div className="summary-row">
                      <span>Performance</span>
                      <strong>{person.performance}%</strong>
                    </div>
                    <div className="summary-row">
                      <span>Revenue</span>
                      <strong>
                        {formatMoney(
                          invoices
                            .filter((invoice) => invoice.accountant === person.name)
                            .reduce((sum, invoice) => sum + Number(invoice.amount), 0),
                        )}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="summary-grid personal-summary-grid">
                <div className="summary-card">
                  <div className="person-avatar large">{currentUser.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>
                  <h3>{currentUser}</h3>
                  <div className="summary-row">
                    <span>My invoices</span>
                    <strong>{visibleStats.total}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Processed</span>
                    <strong>{visibleStats.processed}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Pending</span>
                    <strong>{visibleStats.pending}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Performance</span>
                    <strong>{visibleStats.performance}%</strong>
                  </div>
                  <div className="summary-row">
                    <span>Revenue</span>
                    <strong>{formatMoney(visibleStats.totalRevenueValue)}</strong>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {activePage === "Reports" && (
          <div className="report-panel panel">
            <div className="panel-header">
              <div>
                <h2>Overview</h2>
                <p>Financial snapshot for the current operating cycle.</p>
              </div>
            </div>

            <div className="report-stats">
              <div className="report-stat">
                <span>Total revenue</span>
                <strong>{formatMoney(totalRevenue)}</strong>
              </div>
              <div className="report-stat">
                <span>Pending</span>
                <strong>{invoices.filter((invoice) => invoice.status === "Pending").length}</strong>
              </div>
              <div className="report-stat">
                <span>Processed</span>
                <strong>{invoices.filter((invoice) => invoice.status === "Processed").length}</strong>
              </div>
            </div>
          </div>
        )}

        {activePage === "Settings" && currentUser === adminUser && (
          <div className="settings-layout">
            <section className="panel practice-data-panel">
              <div className="panel-header">
                <div>
                  <h2>Practice data</h2>
                  <p>Add sample invoices from the previous month to compare activity.</p>
                </div>
              </div>

              <div className="practice-data-content">
                <span className="practice-data-badge">Test records only</span>
                <p>Four sample invoices will be added to the previous calendar month.</p>
                <button
                  type="button"
                  className="add-button small"
                  onClick={handleLoadPracticeData}
                  disabled={practiceMonthInvoices.every((sample) => invoices.some((invoice) => invoice.id === sample.id))}
                >
                  {practiceMonthInvoices.every((sample) => invoices.some((invoice) => invoice.id === sample.id))
                    ? "Practice data loaded"
                    : "Load practice data"}
                </button>
              </div>
            </section>

            <section className="panel employee-settings-panel">
              <div className="panel-header">
                <div>
                  <h2>Employee management</h2>
                  <p>Add employees and create their login details.</p>
                </div>
              </div>

              <form className="employee-form" onSubmit={handleAddEmployee}>
                <label>
                  Employee name
                  <input
                    type="text"
                    name="name"
                    value={employeeForm.name}
                    onChange={handleEmployeeFormChange}
                    placeholder="e.g. Alice Mwangi"
                  />
                </label>

                <label>
                  Temporary password
                  <input
                    type="password"
                    name="password"
                    value={employeeForm.password}
                    onChange={handleEmployeeFormChange}
                    placeholder="Create a password"
                  />
                </label>

                <button type="submit" className="add-button small">
                  Add employee
                </button>
              </form>
            </section>

            <section className="panel employee-list-panel">
              <div className="panel-header">
                <div>
                  <h2>Current employees</h2>
                  <p>{employees.length} employee{employees.length === 1 ? "" : "s"} can access the system.</p>
                </div>
              </div>

              <div className="employee-list">
                {employees.map((employee) => {
                  const person = accountants.find((entry) => entry.name === employee);

                  return (
                    <div className="employee-row" key={employee}>
                      <div className="person">
                        <div className="person-avatar">{person?.initials ?? employee.slice(0, 2).toUpperCase()}</div>
                        <div>
                          <strong>{employee}</strong>
                          <span>Accountant</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="remove-employee-button"
                        onClick={() => handleRemoveEmployee(employee)}
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;