import { FC } from 'react'
import { Table, Select, Input, Card, Badge, Pagination } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import styles from './projectTable.module.scss'

interface Project {
  id: string
  name: string
  email: string
  admin?: string
  recycler?: string
  status: string
  quantity: number
}

interface Props {
  data: Project[]
  total: number
  page: number
  pageSize: number
  onPageChange: (page: number) => void
}

const ProjectsTable: FC<Props> = ({
  data,
  total,
  page,
  pageSize,
  onPageChange,
}) => {
  const columns = [
    {
      title: 'Project Number',
      dataIndex: 'id',
      width: 140,
      render: (value: string) => (
        <span className={styles.primaryLink}>{value}</span>
      ),
    },
    {
      title: 'Project Name',
      dataIndex: 'name',
    },
    {
      title: 'Customer Email',
      dataIndex: 'email',
    },
    {
      title: 'Assigned Admin',
      dataIndex: 'admin',
      width: 150,
      render: () => <Select className={styles.select} placeholder="Select" />,
    },
    {
      title: 'Recycler',
      dataIndex: 'recycler',
      width: 150,
      render: () => <Select className={styles.select} placeholder="Select" />,
    },
    {
      title: 'Project Status',
      dataIndex: 'status',
      width: 150,
      render: (status: Project['status']) => (
        <Badge
          color={
            status === 'Accepted'
              ? 'green'
              : status === 'Pending'
                ? 'blue'
                : status === 'Expired'
                  ? 'gray'
                  : 'red'
          }
          text={status}
        />
      ),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      width: 100,
    },
  ]

  return (
    <Card className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>Projects</div>

        <div className={styles.actions}>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search"
            className={styles.search}
          />
        </div>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        bordered={false}
        className={styles.table}
      />

      <div className={styles.footer}>
        <span className={styles.resultsText}>
          Showing {data.length} of {total} results
        </span>

        <Pagination
          total={total}
          current={page}
          pageSize={pageSize}
          size="small"
          onChange={onPageChange}
        />
      </div>
    </Card>
  )
}

export default ProjectsTable
