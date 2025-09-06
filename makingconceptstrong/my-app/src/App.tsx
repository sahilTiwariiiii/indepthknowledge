import { sidebaritem } from './components/SidebarItems';
import SideBarItemSingle from './components/SideBarItemSingle'
const App=()=>{
  return (
    <>
    {/* <SideBarItemSingle  /> */}
    <div  style={{display:'flex',flexDirection:'column',gap:'40px'}}>
    {sidebaritem.map(item=>(
      <SideBarItemSingle
      icon={item.icon}
        description={item.description}
          headname={item.headname}
      />
    ))}
    </div>
    </>
  )
}
export default App;