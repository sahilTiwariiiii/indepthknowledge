import React from "react";

export interface SidebarItemProps{
headname:string,
description:string,
icon:string
}
// you cannot direct declare type of parameter while destructuring like this -> const SideBarItemSingle=({icon:any,headname,description})=>{  this will through error

// 1 way of declaring type of parameters 
// const SideBarItemSingle=({icon,headname,description}:{icon:any,headname:any,description:any
// })=>{
//     return (
//         <>
//       <span>{icon}</span>
//             <span>{headname}</span>
//             <span>{description}</span>
       
//         </>
//     )
// }

// 2nd way using Interfaces
// const SideBarItemSingle=({icon,description,headname}
//     // all the parameters icon,description,headname is type of SidebarItemProps interface
//     :SidebarItemProps)=>{
//     return (
//              <>
//       <span>{icon}</span>
//             <span>{headname}</span>
//             <span>{description}</span>
       
//         </>
//     )
// }
// same thing which we do in 2nd way == 3 ways more used in industry
const SideBarItemSingle: React.FC<SidebarItemProps> = ({icon,description,headname}) => {
    return (
        <>
        <span>{icon}</span>
        <span>{description}</span>
        <span>{headname}</span>
        </>
    )
}

export default SideBarItemSingle;
