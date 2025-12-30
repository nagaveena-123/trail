import { Component } from "react";
import Cards from "./Cards"
import Child from "./Child"
import DefaultProps from "./DefaultProps";
class App extends Component{
  render(){
    return (
      <>
      {/* <Child ename="veena" age={21} 
      present={true} 
      otherdetails={null} 
      skills={["java","python"]} 
      empaddress={{area:"kphb",street:"brandfactory"}} 
      empdata={function() {console.log("hello")}}/> 
       <Child ename="Hema" age={22}/>
      <Child ename="chutki" age={20}/>
      <Child ename="nicky" age={23}/>
      <Child ename="pinky" age={18}/> 
      
      <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png" imgAlt="card-1"
      title="CompTIA" description="Cloud,NetWorking,CyberSecurity"
      />
      <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/aws-thumbnail.png" imgAlt="card-2"
      title="AWS" description="Cloud, AI, Coding, Networking"
      />
    <Cards imgSrc="https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/pmi-thumbnail.png" imgAlt="card-3" title="PMI"
    description="Program Management"/> */}
    <DefaultProps mobileNo={1234567890} username="Veena"/>
      </>
    )      
  }
}
export default App