import Sidebar from 'src/shared/components/Sidebar'
import styles from './dashboardPage.module.scss'
import TopNav from 'src/shared/components/Topnavbar'

const DashboardPage = () => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <TopNav />
      </main>
    </div>
  )
}

export default DashboardPage
