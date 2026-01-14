import './App.css'

//subir
const App =()  => {
  const course = 'Frameworks para desarrollo web'
  const part1 = 'fundamentals of react'
  const exercises1 =10
  const part2 = 'using props to pass data'
  const excercises2 = 7
  const part3 = 'state pf a component'
  const excercises3 =14

  return(
    <div>
      <Encabezado course={course}/>
      <Contenido
        par1={part1} ex1={exercises1}
        par2={part2} ex2={excercises2}
        par3={part3} ex3={excercises3}
      />
      <Total total={exercises1 + excercises2 + excercises3}/>
    </div>
  )

  
}
//COMPONENTES
const Encabezado =(props) =>{
  return(
    console.log('el encabezado funciona y aparece en esta app'),
    <div>   
      <h1>Este curso se llama {props.course}</h1> 
    </div>
)}

const Partes = (props) =>{
  return(
    <div>
      <h2>Titulo:{props.name}</h2>
      <p>Número de ejercicios: {props.excercises}</p>
    </div>
  )
}
const Contenido = (props) =>{
  return(
    console.log('El contenido funciina'),
    <div>
      <Partes name={props.par1} excercises={props.ex1}/>
      <Partes name={props.par2} excercises={props.ex2}/>
      <Partes name={props.par3} excercises={props.ex3}/>

    </div>
    
  )
}

const Total = (props) =>{
  return (
    console.log('el total funciona'),
    <p>El total de ejercicios es {props.total}</p>
  )
    
}


export default App
