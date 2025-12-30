import { Component } from "react";
class Child extends Component{
  constructor(props){
    super(props);
  }
  render(){
    console.log(this.props)
    return (
      <div>
        <p>My Name is {this.props.ename} and my age is {this.props.age} my skills is {this.props.skills[1]} street is {this.props.empaddress.street}</p>
       
      </div>
    )
  }
}
export default Child