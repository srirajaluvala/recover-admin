import Sidebar from 'src/shared/components/Sidebar'
import styles from './dashboardPage.module.scss'

const DashboardPage = () => {
  return (
    <div className={styles.layout}>
      <Sidebar />
    </div>
  )
}

export default DashboardPage
