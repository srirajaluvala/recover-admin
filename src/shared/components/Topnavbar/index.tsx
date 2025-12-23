import { FC } from 'react'
import { BellOutlined, SearchOutlined } from '@ant-design/icons'
import { Avatar, Input } from 'antd'
import styles from './topNavbar.module.scss'

const TopNav: FC = () => {
  return (
    <div className={styles.topnav}>
      <Input
        prefix={<SearchOutlined />}
        placeholder="Search..."
        className={styles.search}
      />

      <div className={styles.actions}>
        <BellOutlined className={styles.icon} />
        <Avatar src="https://i.pravatar.cc/40" />
        <span className={styles.username}>Jessica Watzman</span>
      </div>
    </div>
  )
}

export default TopNav
