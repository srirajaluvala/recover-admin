import { FC } from 'react'
import { Menu } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DatabaseOutlined,
  TeamOutlined,
  HistoryOutlined,
} from '@ant-design/icons'
import styles from './sidebar.module.scss'

const Sidebar: FC = () => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>REC✳VER</div>

      <Menu
        mode="inline"
        className={styles.menu}
        defaultSelectedKeys={['dashboard']}
      >
        <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
          Dashboard
        </Menu.Item>
        <Menu.Item key="logistics" icon={<DatabaseOutlined />}>
          Logistics
        </Menu.Item>
        <Menu.Item key="user-management" icon={<UserOutlined />}>
          User Management
        </Menu.Item>
        <Menu.Item key="activity" icon={<HistoryOutlined />}>
          Activity Log
        </Menu.Item>
        <Menu.Item key="recycler" icon={<TeamOutlined />}>
          Recycler Management
        </Menu.Item>
        <Menu.Item key="settings" icon={<SettingOutlined />}>
          Settings
        </Menu.Item>
        <Menu.Item
          key="logout"
          icon={<LogoutOutlined />}
          className={styles.logout}
        >
          Logout
        </Menu.Item>
      </Menu>
    </div>
  )
}

export default Sidebar
