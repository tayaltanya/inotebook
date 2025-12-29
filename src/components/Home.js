import Notes from './Notes';
//import { Alert } from './Alert';

export const Home = (props) => {
   const {showAlert} = props;

    return (
        <div> 
            <Notes showAlert={showAlert}/>
        </div>
    )
}