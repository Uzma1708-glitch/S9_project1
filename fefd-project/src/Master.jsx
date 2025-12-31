import React from 'react'

function Master() {
    return (
        <div>
            <fieldset>
                <form >
                    <h1>REGISTRATION FORM</h1>
                    <label>enter your name:</label> &nbsp;
                    <input type="text" placeholder='.....' required /><br /><br />
                    <label>enter your phone number:</label> &nbsp;
                    <input type="number" placeholder='.....' required /><br /><br />
                    <label>enter your education:</label>&nbsp;
                    <select>
                        <option> 12th grad</option>
                        <option>UG grad</option>
                        <option>PG grad</option>
                       </select> <br /><br />
                       <button>Submit</button>
                </form>
            </fieldset>
        </div>
    )
}

export default Master
