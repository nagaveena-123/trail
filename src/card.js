let cardDetails=[
  // {
  //   imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/comptia-thumbnail.png",
  //   imgAlt:"card-1",
  //   title:"CompTIA",
  //   description:"Cloud,NetWorking,CyberSecurity"
  // }
  // {
  //    imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/aws-thumbnail.png", 
  //   imgAlt:"card-2",
  //   title:"AWS", 
  //   description:"Cloud, AI, Coding, Networking"
  // }
  // {
  //   imgSrc:"https://frontends.udemycdn.com/frontends-homepage/staticx/udemy/images/cert-prep/pmi-thumbnail.png", imgAlt:"card-3", title:"PMI",
  //   description:"Program Management"
  // }
     {
      cardDetailsmap(res => (
        <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt}/> 
      ))
     }
]
export default App