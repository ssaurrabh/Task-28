import '../src/App.css'

function App() {

  let data = [
    {
      image: '../public/images/1.jpg',
      name: 'Card 1',
      desc: "this is card 1 desc"
    },
    {
      image: '../public/images/2.jpg',
      name: 'Card 2',
      desc: "this is card 2 desc"
    },
    {
      image: '../public/images/3.jpg',
      name: 'Card 3',
      desc: "this is card 3 desc"
    },
    {
      image: '../public/images/4.jpg',
      name: 'Card 4',
      desc: "this is card 4 desc"
    },
    {
      image: '../public/images/5.jpg',
      name: 'Card 5',
      desc: "this is card 5 desc"
    },
    {
      image: '../public/images/6.jpg',
      name: 'Card 6',
      desc: "this is card 6 desc"
    },
    {
      image: '../public/images/7.jpg',
      name: 'Card 7',
      desc: "this is card 7 desc"
    },
    {
      image: '../public/images/8.jpg',
      name: 'Card 8',
      desc: "this is card 8 desc"
    },
    {
      image: '../public/images/9.jpg',
      name: 'Card 9',
      desc: "this is card 9 desc"
    }
  ]
  return (
    <>
      <div className="main">
        <h1 className='mainhead'>All the cards are here</h1>
        <div className='diff'>
          {
            data.map((item, index) => (
              <div key={index} className='bord'>
                <img className="image" src={item.image} alt={item.name} />
                <h3>{item.name}</h3>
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
