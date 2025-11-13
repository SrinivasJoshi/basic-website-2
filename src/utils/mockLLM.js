// Mock LLM that returns different UI components based on user input
export const simulateLLMResponse = async (userInput) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  const input = userInput.toLowerCase()

  // Dashboard/Analytics queries
  if (input.includes('dashboard') || input.includes('sales') || input.includes('analytics')) {
    return [
      {
        type: 'text',
        content: 'Here\'s your sales dashboard with key metrics:'
      },
      {
        type: 'grid',
        columns: 3,
        items: [
          {
            type: 'card',
            title: 'Total Revenue',
            description: '$124,500',
            footer: '+12% from last month'
          },
          {
            type: 'card',
            title: 'New Customers',
            description: '1,234',
            footer: '+8% from last month'
          },
          {
            type: 'card',
            title: 'Orders',
            description: '856',
            footer: '+23% from last month'
          }
        ]
      },
      {
        type: 'chart',
        chartType: 'line',
        title: 'Sales Trend',
        data: [
          { name: 'Jan', value: 4000 },
          { name: 'Feb', value: 3000 },
          { name: 'Mar', value: 5000 },
          { name: 'Apr', value: 4500 },
          { name: 'May', value: 6000 },
          { name: 'Jun', value: 5500 }
        ]
      }
    ]
  }

  // Form queries
  if (input.includes('form') || input.includes('registration') || input.includes('sign up')) {
    return {
      type: 'form',
      title: 'User Registration',
      fields: [
        {
          name: 'fullName',
          label: 'Full Name',
          type: 'text',
          placeholder: 'John Doe',
          required: true
        },
        {
          name: 'email',
          label: 'Email',
          type: 'email',
          placeholder: 'john@example.com',
          required: true
        },
        {
          name: 'password',
          label: 'Password',
          type: 'password',
          placeholder: '••••••••',
          required: true
        },
        {
          name: 'role',
          label: 'Role',
          type: 'select',
          options: ['User', 'Admin', 'Manager'],
          required: true
        },
        {
          name: 'newsletter',
          label: 'Subscribe to newsletter',
          type: 'checkbox'
        }
      ]
    }
  }

  // Table queries
  if (input.includes('table') || input.includes('list') || input.includes('comparison') || input.includes('product')) {
    return {
      type: 'table',
      columns: ['Product', 'Price', 'Stock', 'Status'],
      data: [
        ['iPhone 15 Pro', '$999', '45', 'In Stock'],
        ['MacBook Air', '$1,199', '23', 'In Stock'],
        ['AirPods Pro', '$249', '0', 'Out of Stock'],
        ['iPad Air', '$599', '67', 'In Stock'],
        ['Apple Watch', '$399', '12', 'Low Stock']
      ]
    }
  }

  // Chart queries
  if (input.includes('chart') || input.includes('graph') || input.includes('visual')) {
    const chartTypes = ['bar', 'line', 'pie']
    const randomType = chartTypes[Math.floor(Math.random() * chartTypes.length)]

    return {
      type: 'chart',
      chartType: randomType,
      title: 'Data Visualization',
      data: [
        { name: 'Category A', value: 400 },
        { name: 'Category B', value: 300 },
        { name: 'Category C', value: 500 },
        { name: 'Category D', value: 200 },
        { name: 'Category E', value: 350 }
      ]
    }
  }

  // Weather widget
  if (input.includes('weather')) {
    return [
      {
        type: 'card',
        title: '🌤️ San Francisco Weather',
        description: 'Partly cloudy with a high of 72°F',
        footer: 'Last updated: Just now'
      },
      {
        type: 'grid',
        columns: 4,
        items: [
          { type: 'card', title: 'Mon', description: '☀️ 75°F' },
          { type: 'card', title: 'Tue', description: '🌥️ 68°F' },
          { type: 'card', title: 'Wed', description: '🌧️ 62°F' },
          { type: 'card', title: 'Thu', description: '⛅ 70°F' }
        ]
      }
    ]
  }

  // Pricing or cards
  if (input.includes('pricing') || input.includes('plan')) {
    return {
      type: 'grid',
      columns: 3,
      items: [
        {
          type: 'card',
          title: 'Basic',
          description: '$9/month',
          footer: 'Perfect for individuals',
          actions: [
            { label: 'Select Plan', primary: true, onClick: () => alert('Basic plan selected!') }
          ]
        },
        {
          type: 'card',
          title: 'Pro',
          description: '$29/month',
          footer: 'Best for professionals',
          actions: [
            { label: 'Select Plan', primary: true, onClick: () => alert('Pro plan selected!') }
          ]
        },
        {
          type: 'card',
          title: 'Enterprise',
          description: '$99/month',
          footer: 'For large teams',
          actions: [
            { label: 'Contact Sales', primary: true, onClick: () => alert('Enterprise contacted!') }
          ]
        }
      ]
    }
  }

  // User profile or details
  if (input.includes('profile') || input.includes('user') || input.includes('account')) {
    return [
      {
        type: 'card',
        title: 'User Profile',
        description: 'View and manage your account information'
      },
      {
        type: 'table',
        columns: ['Field', 'Value'],
        data: [
          ['Name', 'John Doe'],
          ['Email', 'john@example.com'],
          ['Role', 'Administrator'],
          ['Member Since', 'January 2024'],
          ['Last Login', '2 hours ago']
        ]
      }
    ]
  }

  // Default response with mixed components
  return [
    {
      type: 'text',
      content: 'I can help you with various types of UI components! Try asking me to:'
    },
    {
      type: 'card',
      title: '✨ Available Components',
      description: 'I can generate dashboards, forms, tables, charts, cards, and more. Just describe what you need!'
    },
    {
      type: 'grid',
      columns: 2,
      items: [
        {
          type: 'card',
          title: '📊 Data Visualization',
          description: 'Ask for charts, graphs, or analytics dashboards'
        },
        {
          type: 'card',
          title: '📝 Forms',
          description: 'Request registration forms, surveys, or input fields'
        },
        {
          type: 'card',
          title: '📋 Tables',
          description: 'Get data tables, product lists, or comparisons'
        },
        {
          type: 'card',
          title: '🎨 Layouts',
          description: 'Create custom card layouts and grids'
        }
      ]
    }
  ]
}
