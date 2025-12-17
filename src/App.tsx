import { useMemo, useState } from 'react'
import { Tabs } from 'antd'
import { HomeOutlined, UserOutlined } from '@ant-design/icons'
import './App.css'
import { HomePager } from './page/home'
import { MePager } from './page/me'

function App() {
  const [activeKey, setActiveKey] = useState('home')

  const items = useMemo(
    () => [
      {
        key: 'home',
        label: '首页',
        icon: <HomeOutlined />,
        children: <HomePager />,
      },
      {
        key: 'me',
        label: '我的',
        icon: <UserOutlined />,
        children: <MePager />,
      },
    ],
    [],
  )

  return (
    <div className="app-shell">
      <Tabs
        className="app-tabs"
        activeKey={activeKey}
        onChange={setActiveKey}
        tabPosition="bottom"
        items={items}
        centered
      />
    </div>
  )
}

export default App
