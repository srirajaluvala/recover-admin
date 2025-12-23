import Sidebar from 'src/shared/components/Sidebar'
import styles from './dashboardPage.module.scss'
import TopNav from 'src/shared/components/Topnavbar'
import ProjectsTable from 'src/shared/components/ProjectTable'

const DashboardPage = () => {
  const mockData = Array(10)
    .fill(null)
    .map((_, i) => ({
      id: `872873${i}`,
      name: `Project ${i}`,
      email: `mail@project${i}.com`,
      status: i % 2 === 0 ? 'Accepted' : 'Pending',
      quantity: 10,
    }))
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <TopNav />
        <div>
          <ProjectsTable
            data={mockData}
            total={1000}
            page={1}
            pageSize={25}
            onPageChange={() => {}}
          />
        </div>
      </main>
    </div>
  )
}

export default DashboardPage
