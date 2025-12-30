import { Component } from "react";
export default class DefaultProps extends Component{
  constructor(props){
    super(props);
  }
  static DefaultProps = {
    email:"veena@gmail.com",
    gender:"Female"
  }
  render () {
    console.log(this.props) ;  // {mobileNo:1234567890,username:"veena"}
      return <div>{this.props.gender}</div>;
  }
}

