import Card from './ui/Card'
import Table from './ui/Table'
import Form from './ui/Form'
import Chart from './ui/Chart'
import Button from './ui/Button'
import TextBlock from './ui/TextBlock'

const UIRenderer = ({ content, darkMode }) => {
  // Content can be a string or an array of UI components
  if (typeof content === 'string') {
    return <TextBlock text={content} darkMode={darkMode} />
  }

  // Render multiple UI components
  if (Array.isArray(content)) {
    return (
      <div className="space-y-4">
        {content.map((component, index) => (
          <div key={index}>
            {renderComponent(component, darkMode)}
          </div>
        ))}
      </div>
    )
  }

  // Render single component
  return renderComponent(content, darkMode)
}

const renderComponent = (component, darkMode) => {
  if (!component || !component.type) {
    return <TextBlock text={String(component)} darkMode={darkMode} />
  }

  switch (component.type) {
    case 'text':
      return <TextBlock text={component.content} darkMode={darkMode} />

    case 'card':
      return (
        <Card
          title={component.title}
          description={component.description}
          footer={component.footer}
          actions={component.actions}
          darkMode={darkMode}
        />
      )

    case 'table':
      return (
        <Table
          columns={component.columns}
          data={component.data}
          darkMode={darkMode}
        />
      )

    case 'form':
      return (
        <Form
          title={component.title}
          fields={component.fields}
          onSubmit={component.onSubmit}
          darkMode={darkMode}
        />
      )

    case 'chart':
      return (
        <Chart
          chartType={component.chartType}
          data={component.data}
          title={component.title}
          darkMode={darkMode}
        />
      )

    case 'button':
      return (
        <Button
          text={component.text}
          variant={component.variant}
          onClick={component.onClick}
          darkMode={darkMode}
        />
      )

    case 'grid':
      return (
        <div className={`grid ${component.columns ? `grid-cols-${component.columns}` : 'grid-cols-2'} gap-4`}>
          {component.items?.map((item, idx) => (
            <div key={idx}>{renderComponent(item, darkMode)}</div>
          ))}
        </div>
      )

    default:
      return <TextBlock text="Unknown component type" darkMode={darkMode} />
  }
}

export default UIRenderer
