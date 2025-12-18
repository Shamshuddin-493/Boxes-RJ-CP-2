const Box = props => {
  const {name, bg_color} = props
  return (
    <div className={`box ${bg_color}`}>
      <p>{name}</p>
    </div>
  )
}

const element = (
  <div className='bg-cntnr'>
    <h1 className='hd'>Boxes</h1>
    <div className='box-cntnr'>
      <Box name='small' bg_color='box1'/>
      <Box name='medium' bg_color='box2'/>
      <Box name='large' bg_color='box3'/>
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
