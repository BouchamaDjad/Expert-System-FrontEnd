import './App.css'

function App() {

  const apiCall = async () => {
    const url = 'http://127.0.0.1:80/KB/';

    const bf = document.getElementById("bf").value.split(',');
    
    const Bc = {
      base_fait:bf,
      base_regle:[]
    };

    await fetch(url + 'init',{
      method:'POST',
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(Bc)
    }).then(e => {return e.json()}).catch(e => new Error(e));


    const goals = document.getElementById("but").value.split(',');

    const but = {goals:goals};

    const choix = document.querySelector('input[name="chainingRadio"]:checked').value;

    fetch(`${url}chaining/${choix}`,{
      method:'PUT',
      headers: {
        "Content-Type": "application/json",
      },
      body:JSON.stringify(but)
    }).then(e => e
                  .json()
                  .then(e => alert(e))
            )
      .catch(e => console.error(e))
  } 
  
  return (
    <>
      <label htmlFor="bf"> Base des Faits </label>
      <input type="text" name="base des faits" id="bf" required/> <br />

      <label htmlFor="goals"> Goals </label>
      <input type="text" name="goals" id="but" required/>  <br />

      <input type='radio' name='chainingRadio' id='FrwrdChoix' value={"Forward"} checked/>
      <label htmlFor='FrwrdChoix'>Forward</label>

      <input type='radio' name='chainingRadio' id='bckwrdChoix' value={"Backward"}/>
      <label htmlFor='bckwrdChoix'>Backward</label>   <br />

      <button onClick={apiCall}>Run the Expert System</button>
    </>
  )
}

export default App
