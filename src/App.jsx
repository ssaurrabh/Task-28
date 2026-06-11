import '../src/App.css'
import Grab from './Grab'

function App() {

  const {data, load, err} = Grab('/cards.json')

  if(load){
    return (
      <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', color:'white', backgroundColor:'black'}}>
        <h2>Loading... Please wait...</h2>
      </div>
    )
  }
  if(err){
    return (
      <div style={{color:'white', backgroundColor:'black'}}>
        <h2>Error: {err}</h2>
      </div>
    )
  }


  return (
    <>
      <div className="main">
        <h1 className='mainhead'>All the cards are here</h1>
        <div className='diff'>
          {
            data?.map((item, index) => (
              <div key={index} className='bord'>
                <img className="image " src={item.image} alt={item.name} />
                <h3 className='text-3xl'>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            ))
          }
        </div>

      </div>
    </>
  )
}

export default App
