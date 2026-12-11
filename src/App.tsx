
import { useState, useEffect } from 'react'
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Package,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  CircleDollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  Filter,
  X,
  Plus,
  Trash2,
  Pencil,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import './App.css'

// REVENUE DATA
const revenueData = [
  { month: 'Jan', revenue: 12000, expenses: 7000 },
  { month: 'Feb', revenue: 18000, expenses: 9000 },
  { month: 'Mar', revenue: 15000, expenses: 8000 },
  { month: 'Apr', revenue: 25000, expenses: 12000 },
  { month: 'May', revenue: 22000, expenses: 11000 },
  { month: 'Jun', revenue: 30000, expenses: 15000 },
  { month: 'Jul', revenue: 28000, expenses: 13000 },
  { month: 'Aug', revenue: 38000, expenses: 18000 },
  { month: 'Sep', revenue: 32000, expenses: 16000 },
  { month: 'Oct', revenue: 45000, expenses: 20000 },
  { month: 'Nov', revenue: 40000, expenses: 19000 },
  { month: 'Dec', revenue: 52000, expenses: 24000 },
]

// ORDERS DATA
const initialOrders = [
  { id: '#ORD-1001', customer: 'Abebe Kebede', product: 'Wireless Headphones', date: 'Dec 10, 2026', amount: 120, status: 'Completed' },
  { id: '#ORD-1002', customer: 'Sara Ahmed', product: 'Smart Watch', date: 'Dec 10, 2026', amount: 250, status: 'Pending' },
  { id: '#ORD-1003', customer: 'Daniel Bekele', product: 'Laptop Stand', date: 'Dec 09, 2026', amount: 85, status: 'Processing' },
  { id: '#ORD-1004', customer: 'Hana Tesfaye', product: 'Wireless Mouse', date: 'Dec 09, 2026', amount: 45, status: 'Completed' },
  { id: '#ORD-1005', customer: 'Mohammed Ali', product: 'Mechanical Keyboard', date: 'Dec 08, 2026', amount: 150, status: 'Cancelled' },
]
interface Customer {
  id: number
  name: string
  email: string
  phone: string
  orders: number
  spent: number
  status: string
}

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

// CUSTOMERS DATA
const initialCustomers = [
  { id: 1, name: 'Abebe Kebede', email: 'abebe@example.com', phone: '+251 911 234 567', orders: 12, spent: 1250, status: 'Active' },
  { id: 2, name: 'Sara Ahmed', email: 'sara@example.com', phone: '+251 922 345 678', orders: 8, spent: 980, status: 'Active' },
  { id: 3, name: 'Daniel Bekele', email: 'daniel@example.com', phone: '+251 933 456 789', orders: 5, spent: 450, status: 'Active' },
  { id: 4, name: 'Hana Tesfaye', email: 'hana@example.com', phone: '+251 944 567 890', orders: 3, spent: 320, status: 'Inactive' },
  { id: 5, name: 'Mohammed Ali', email: 'mohammed@example.com', phone: '+251 955 678 901', orders: 10, spent: 1800, status: 'Active' },
]

// PRODUCTS DATA
const initialProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: 120, stock: 45 },
  { id: 2, name: 'Smart Watch', category: 'Electronics', price: 250, stock: 8 },
  { id: 3, name: 'Laptop Stand', category: 'Accessories', price: 85, stock: 0 },
  { id: 4, name: 'Wireless Mouse', category: 'Accessories', price: 45, stock: 32 },
  { id: 5, name: 'Mechanical Keyboard', category: 'Electronics', price: 150, stock: 5 },
]

function App() {
  // SEARCH AND FILTER STATES
  const [searchTerm, setSearchTerm] = useState('')
  const [globalSearch, setGlobalSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [customerSearch, setCustomerSearch] = useState('')

 const [customers, setCustomers] = useState<Customer[]>(() => {
  const savedCustomers = localStorage.getItem('opsflow-customers')
  return savedCustomers ? JSON.parse(savedCustomers) : initialCustomers
})

  const [showCustomerForm, setShowCustomerForm] = useState(false)
  const [editingCustomerId, setEditingCustomerId] = useState<number | null>(null)
  const [customerToDelete, setCustomerToDelete] = useState<{
    id: number
    name: string
  } | null>(null)

  const [newCustomer, setNewCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  })

  // PRODUCT STATES
  const [products, setProducts] = useState<Product[]>(() => {
  const savedProducts = localStorage.getItem('opsflow-products')
  return savedProducts ? JSON.parse(savedProducts) : initialProducts
})

  const [productSearch, setProductSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [showProductForm, setShowProductForm] = useState(false)
  const [editingProductId, setEditingProductId] = useState<number | null>(null)

  const [productToDelete, setProductToDelete] = useState<{
    id: number
    name: string
  } | null>(null)

  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
  })

  // SAVE CUSTOMERS
  useEffect(() => {
    localStorage.setItem('opsflow-customers', JSON.stringify(customers))
  }, [customers])

  // SAVE PRODUCTS
  useEffect(() => {
    localStorage.setItem('opsflow-products', JSON.stringify(products))
  }, [products])

  // FILTER ORDERS
  const filteredOrders = initialOrders.filter((order) => {
    const search = searchTerm.toLowerCase().trim()

    const matchesSearch =
      order.id.toLowerCase().includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.product.toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter

    return matchesSearch && matchesStatus
  })

  // GLOBAL SEARCH
  const globalResults = initialOrders.filter((order) => {
    const search = globalSearch.toLowerCase().trim()

    return (
      order.id.toLowerCase().includes(search) ||
      order.customer.toLowerCase().includes(search) ||
      order.product.toLowerCase().includes(search)
    )
  })

  // CUSTOMER SEARCH
  const filteredCustomers = customers.filter((customer) => {
    const search = customerSearch.toLowerCase().trim()

    return (
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone.toLowerCase().includes(search)
    )
  })

  // ADD CUSTOMER
  const handleAddCustomer = () => {
    if (
      !newCustomer.name.trim() ||
      !newCustomer.email.trim() ||
      !newCustomer.phone.trim()
    ) {
      alert('Please fill in all customer fields.')
      return
    }

    const customer = {
      id: Date.now(),
      name: newCustomer.name.trim(),
      email: newCustomer.email.trim(),
      phone: newCustomer.phone.trim(),
      orders: 0,
      spent: 0,
      status: 'Active',
    }

    setCustomers((previousCustomers) => [
      ...previousCustomers,
      customer,
    ])

    setNewCustomer({ name: '', email: '', phone: '' })
    setShowCustomerForm(false)
  }

  // EDIT CUSTOMER
  const handleEditCustomer = () => {
    if (
      !newCustomer.name.trim() ||
      !newCustomer.email.trim() ||
      !newCustomer.phone.trim()
    ) {
      alert('Please fill in all customer fields.')
      return
    }

    setCustomers((previousCustomers) =>
      previousCustomers.map((customer) =>
        customer.id === editingCustomerId
          ? {
              ...customer,
              name: newCustomer.name.trim(),
              email: newCustomer.email.trim(),
              phone: newCustomer.phone.trim(),
            }
          : customer
      )
    )

    setEditingCustomerId(null)
    setNewCustomer({ name: '', email: '', phone: '' })
    setShowCustomerForm(false)
  }

  // START EDITING CUSTOMER
  const startEditingCustomer = (
    customer: (typeof initialCustomers)[number]
  ) => {
    setEditingCustomerId(customer.id)

    setNewCustomer({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
    })

    setShowCustomerForm(true)
  }

  // DELETE CUSTOMER
  const handleDeleteCustomer = (id: number, name: string) => {
    setCustomerToDelete({ id, name })
  }

  const confirmDeleteCustomer = () => {
    if (!customerToDelete) return

    setCustomers((previousCustomers) =>
      previousCustomers.filter(
        (customer) => customer.id !== customerToDelete.id
      )
    )

    setCustomerToDelete(null)
  }

  // PRODUCT SEARCH AND FILTER
  const filteredProducts = products.filter((product) => {
    const search = productSearch.toLowerCase().trim()

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)

    const matchesCategory =
      categoryFilter === 'All' ||
      product.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  // STOCK STATUS
  const getStockStatus = (stock: number) => {
    if (stock === 0) return 'Out of Stock'
    if (stock <= 10) return 'Low Stock'
    return 'In Stock'
  }

  // ADD PRODUCT
  const handleAddProduct = () => {
    const price = Number(newProduct.price)
    const stock = Number(newProduct.stock)

    if (
      !newProduct.name.trim() ||
      newProduct.price === '' ||
      newProduct.stock === '' ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock) ||
      price <= 0 ||
      stock < 0
    ) {
      alert('Please enter a valid product name, price and stock.')
      return
    }

    const product = {
      id: Date.now(),
      name: newProduct.name.trim(),
      category: newProduct.category,
      price,
      stock,
    }

    setProducts((previousProducts) => [
      ...previousProducts,
      product,
    ])

    setNewProduct({
      name: '',
      category: 'Electronics',
      price: '',
      stock: '',
    })

    setShowProductForm(false)
  }

  // EDIT PRODUCT
  const handleEditProduct = () => {
    const price = Number(newProduct.price)
    const stock = Number(newProduct.stock)

    if (
      !newProduct.name.trim() ||
      newProduct.price === '' ||
      newProduct.stock === '' ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock) ||
      price <= 0 ||
      stock < 0
    ) {
      alert('Please enter valid product details.')
      return
    }

    setProducts((previousProducts) =>
      previousProducts.map((product) =>
        product.id === editingProductId
          ? {
              ...product,
              name: newProduct.name.trim(),
              category: newProduct.category,
              price,
              stock,
            }
          : product
      )
    )

    setEditingProductId(null)

    setNewProduct({
      name: '',
      category: 'Electronics',
      price: '',
      stock: '',
    })

    setShowProductForm(false)
  }

  // START EDITING PRODUCT
  const startEditingProduct = (
    product: (typeof initialProducts)[number]
  ) => {
    setEditingProductId(product.id)

    setNewProduct({
      name: product.name,
      category: product.category,
      price: String(product.price),
      stock: String(product.stock),
    })

    setShowProductForm(true)
  }

  // DELETE PRODUCT
  const handleDeleteProduct = (id: number, name: string) => {
    setProductToDelete({ id, name })
  }

  const confirmDeleteProduct = () => {
    if (!productToDelete) return

    setProducts((previousProducts) =>
      previousProducts.filter(
        (product) => product.id !== productToDelete.id
      )
    )

    setProductToDelete(null)
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">
          Ops<span>Flow.</span>
        </h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="active" href="#overview">
            <LayoutDashboard size={20} />
            Overview
          </a>

          <a href="#orders">
            <ShoppingCart size={20} />
            Orders
          </a>

          <a href="#customers">
            <Users size={20} />
            Customers
          </a>

          <a href="#products">
            <Package size={20} />
            Products
          </a>

          <a href="#analytics">
            <BarChart3 size={20} />
            Analytics
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a href="#settings">
            <Settings size={20} />
            Settings
          </a>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOPBAR */}
        <header className="topbar">
          <button className="menu-button" type="button">
            <Menu />
          </button>

          <div className="search-box">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search orders, customers, products..."
              value={globalSearch}
              onChange={(event) => setGlobalSearch(event.target.value)}
            />

            {globalSearch && (
              <button
                type="button"
                onClick={() => setGlobalSearch('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="header-right">
            <button className="notification" type="button">
              <Bell size={21} />
              <span></span>
            </button>

            <div className="profile">
              <div className="avatar">YB</div>
              <div>
                <strong>Admin User</strong>
                <small>Administrator</small>
              </div>
            </div>
          </div>
        </header>

        {/* GLOBAL SEARCH RESULTS */}
        {globalSearch.trim() !== '' && (
          <div className="global-search-results">
            <h3>Search Results ({globalResults.length})</h3>

            {globalResults.length > 0 ? (
              globalResults.map((order) => (
                <div className="global-result-item" key={order.id}>
                  <strong>{order.id}</strong>
                  <span>{order.customer}</span>
                  <span>{order.product}</span>
                  <span>${order.amount.toFixed(2)}</span>
                  <span>{order.status}</span>
                </div>
              ))
            ) : (
              <p>No matching orders found.</p>
            )}

            <button
              type="button"
              onClick={() => setGlobalSearch('')}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* DASHBOARD CONTENT */}
        <section className="content" id="overview">

          {/* PAGE HEADING */}
          <div className="page-heading">
            <div>
              <h1>Dashboard Overview</h1>
              <p>Welcome back! Here's what's happening today.</p>
            </div>

            <button className="date-button" type="button">
              Last 30 Days
            </button>
          </div>

          {/* STATISTICS */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Revenue</span>
                <CircleDollarSign />
              </div>
              <h2>$48,294</h2>
              <p className="positive">
                <TrendingUp size={15} />
                +12.8% from last month
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Total Orders</span>
                <ShoppingCart />
              </div>
              <h2>2,450</h2>
              <p className="positive">
                <TrendingUp size={15} />
                +8.2% from last month
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Total Customers</span>
                <Users />
              </div>
              <h2>{customers.length.toLocaleString()}</h2>
              <p className="positive">
                <TrendingUp size={15} />
                Registered customers
              </p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Conversion Rate</span>
                <Activity />
              </div>
              <h2>3.65%</h2>
              <p className="negative">
                <TrendingDown size={15} />
                -1.2% from last month
              </p>
            </div>
          </div>

          {/* REVENUE ANALYTICS */}
          <div className="analytics-card" id="analytics">
            <div className="analytics-heading">
              <div>
                <h2>Revenue Analytics</h2>
                <p>Monthly revenue and expenses overview</p>
              </div>
              <span className="chart-label">2026</span>
            </div>

            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient
                      id="revenueColor"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#edf0f5"
                  />

                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#6366f1"
                    fill="url(#revenueColor)"
                    strokeWidth={3}
                  />

                  <Area
                    type="monotone"
                    dataKey="expenses"
                    name="Expenses"
                    stroke="#10b981"
                    fill="transparent"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT ORDERS */}
          <div className="orders-card" id="orders">
            <div className="orders-heading">
              <div>
                <h2>Recent Orders</h2>
                <p>Manage and monitor customer orders</p>
              </div>

              <div className="order-controls">
                <div className="order-search">
                  <Search size={16} />
                  <input
                    type="search"
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>

                <div className="order-filter">
                  <Filter size={16} />
                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                  >
                    <option value="All">All Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="orders-table-wrapper">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.customer}</td>
                        <td>{order.product}</td>
                        <td>{order.date}</td>
                        <td>${order.amount.toFixed(2)}</td>
                        <td>
                          <span className={`status ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="empty-orders">
                        No orders found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* CUSTOMERS MANAGEMENT */}
          <div className="customers-card" id="customers">
            <div className="customers-heading">
              <div>
                <h2>Customers Management</h2>
                <p>Manage and monitor your registered customers</p>
              </div>

              <button
                type="button"
                className="add-product-button"
                onClick={() => {
                  setShowCustomerForm(!showCustomerForm)

                  if (showCustomerForm) {
                    setEditingCustomerId(null)
                    setNewCustomer({ name: '', email: '', phone: '' })
                  }
                }}
              >
                {showCustomerForm ? <X size={16} /> : <Plus size={16} />}
                {showCustomerForm ? 'Close Form' : 'Add Customer'}
              </button>
            </div>

            {/* CUSTOMER FORM */}
            {showCustomerForm && (
              <div className="product-form">
                <h3>
                  {editingCustomerId !== null
                    ? 'Edit Customer'
                    : 'Add New Customer'}
                </h3>

                <div className="product-form-grid">
                  <input
                    type="text"
                    placeholder="Customer name"
                    value={newCustomer.name}
                    onChange={(event) =>
                      setNewCustomer({
                        ...newCustomer,
                        name: event.target.value,
                      })
                    }
                  />

                  <input
                    type="email"
                    placeholder="Email address"
                    value={newCustomer.email}
                    onChange={(event) =>
                      setNewCustomer({
                        ...newCustomer,
                        email: event.target.value,
                      })
                    }
                  />

                  <input
                    type="tel"
                    placeholder="Phone number"
                    value={newCustomer.phone}
                    onChange={(event) =>
                      setNewCustomer({
                        ...newCustomer,
                        phone: event.target.value,
                      })
                    }
                  />
                </div>

                <button
                  type="button"
                  className="save-product-button"
                  onClick={
                    editingCustomerId !== null
                      ? handleEditCustomer
                      : handleAddCustomer
                  }
                >
                  {editingCustomerId !== null
                    ? 'Update Customer'
                    : 'Save Customer'}
                </button>
              </div>
            )}

            {/* CUSTOMER SEARCH */}
            <div className="customer-search">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search customers by name, email or phone..."
                value={customerSearch}
                onChange={(event) => setCustomerSearch(event.target.value)}
              />
            </div>

            <div className="products-count">
              Showing {filteredCustomers.length} of {customers.length} customers
            </div>

            {/* CUSTOMERS TABLE */}
            <div className="customers-table-wrapper">
              <table className="customers-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Orders</th>
                    <th>Total Spent</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((customer) => (
                      <tr key={customer.id}>
                        <td className="customer-name">{customer.name}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>{customer.orders}</td>
                        <td>${customer.spent.toLocaleString()}</td>
                        <td>
                          <span className={`customer-status ${customer.status.toLowerCase()}`}>
                            {customer.status}
                          </span>
                        </td>
                        <td>
                          <div className="product-actions">
                            <button
                              type="button"
                              className="edit-product-button"
                              title={`Edit ${customer.name}`}
                              aria-label={`Edit ${customer.name}`}
                              onClick={() => startEditingCustomer(customer)}
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              type="button"
                              className="delete-product-button"
                              title={`Delete ${customer.name}`}
                              aria-label={`Delete ${customer.name}`}
                              onClick={() =>
                                handleDeleteCustomer(customer.id, customer.name)
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="empty-orders">
                        No customers found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* PRODUCTS MANAGEMENT */}
          <div className="products-card" id="products">
            <div className="products-heading">
              <div>
                <h2>Products Management</h2>
                <p>Manage your products, prices and inventory</p>
              </div>

              <button
                type="button"
                className="add-product-button"
                onClick={() => {
                  setShowProductForm(!showProductForm)

                  if (showProductForm) {
                    setEditingProductId(null)
                    setNewProduct({
                      name: '',
                      category: 'Electronics',
                      price: '',
                      stock: '',
                    })
                  }
                }}
              >
                {showProductForm ? <X size={16} /> : <Plus size={16} />}
                {showProductForm
                  ? 'Close Form'
                  : editingProductId !== null
                    ? 'Editing Product'
                    : 'Add Product'}
              </button>
            </div>

            {/* PRODUCT FORM */}
            {showProductForm && (
              <div className="product-form">
                <h3>
                  {editingProductId !== null
                    ? 'Edit Product'
                    : 'Add New Product'}
                </h3>

                <div className="product-form-grid">
                  <input
                    type="text"
                    placeholder="Product name"
                    value={newProduct.name}
                    onChange={(event) =>
                      setNewProduct({
                        ...newProduct,
                        name: event.target.value,
                      })
                    }
                  />

                  <select
                    value={newProduct.category}
                    onChange={(event) =>
                      setNewProduct({
                        ...newProduct,
                        category: event.target.value,
                      })
                    }
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Home">Home</option>
                  </select>

                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="Price ($)"
                    value={newProduct.price}
                    onChange={(event) =>
                      setNewProduct({
                        ...newProduct,
                        price: event.target.value,
                      })
                    }
                  />

                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="Stock quantity"
                    value={newProduct.stock}
                    onChange={(event) =>
                      setNewProduct({
                        ...newProduct,
                        stock: event.target.value,
                      })
                    }
                  />
                </div>

                <button
                  type="button"
                  className="save-product-button"
                  onClick={
                    editingProductId !== null
                      ? handleEditProduct
                      : handleAddProduct
                  }
                >
                  {editingProductId !== null
                    ? 'Update Product'
                    : 'Save Product'}
                </button>
              </div>
            )}

            {/* PRODUCT SEARCH AND FILTER */}
            <div className="products-controls">
              <div className="product-search">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Search products..."
                  value={productSearch}
                  onChange={(event) => setProductSearch(event.target.value)}
                />
              </div>

              <div className="product-filter">
                <Filter size={16} />
                <select
                  value={categoryFilter}
                  onChange={(event) => setCategoryFilter(event.target.value)}
                >
                  <option value="All">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Home">Home</option>
                </select>
              </div>
            </div>

            <div className="products-count">
              Showing {filteredProducts.length} of {products.length} products
            </div>

            {/* PRODUCTS TABLE */}
            <div className="products-table-wrapper">
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => {
                      const stockStatus = getStockStatus(product.stock)

                      return (
                        <tr key={product.id}>
                          <td className="product-name">
                            <div className="product-icon">
                              <Package size={18} />
                            </div>
                            {product.name}
                          </td>

                          <td>{product.category}</td>
                          <td>${product.price.toFixed(2)}</td>
                          <td>{product.stock} units</td>

                          <td>
                            <span className={`product-status ${stockStatus.toLowerCase().replace(/ /g, '-')}`}>
                              {stockStatus}
                            </span>
                          </td>

                          <td>
                            <div className="product-actions">
                              <button
                                type="button"
                                className="edit-product-button"
                                title={`Edit ${product.name}`}
                                aria-label={`Edit ${product.name}`}
                                onClick={() => startEditingProduct(product)}
                              >
                                <Pencil size={16} />
                              </button>

                              <button
                                type="button"
                                className="delete-product-button"
                                title={`Delete ${product.name}`}
                                aria-label={`Delete ${product.name}`}
                                onClick={() =>
                                  handleDeleteProduct(product.id, product.name)
                                }
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="empty-orders">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* CUSTOMER DELETE MODAL */}
          {customerToDelete && (
            <div className="delete-modal-overlay">
              <div className="delete-modal">
                <h3>Confirm Customer Delete</h3>

                <p>
                  Are you sure you want to delete{' '}
                  <strong>{customerToDelete.name}</strong>?
                </p>

                <div className="delete-modal-actions">
                  <button
                    type="button"
                    className="cancel-delete-button"
                    onClick={() => setCustomerToDelete(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="confirm-delete-button"
                    onClick={confirmDeleteCustomer}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCT DELETE MODAL */}
          {productToDelete && (
            <div className="delete-modal-overlay">
              <div className="delete-modal">
                <h3>Confirm Product Delete</h3>

                <p>
                  Are you sure you want to delete{' '}
                  <strong>{productToDelete.name}</strong>?
                </p>

                <div className="delete-modal-actions">
                  <button
                    type="button"
                    className="cancel-delete-button"
                    onClick={() => setProductToDelete(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="confirm-delete-button"
                    onClick={confirmDeleteProduct}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  )
}

export default App
