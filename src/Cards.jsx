import { Component } from "react";
class Cards extends Component{
  constructor(props){
    super(props)
  }
  render(){
    return(
      <div>
        <img src={this.props.imgSrc} alt="" style={{width:"200px", margin:"20px"}} />
        <h1>{this.props.title}</h1>
        <p>{this.props.description}</p>
        
      </div>
    )
  }
}
export default Cards