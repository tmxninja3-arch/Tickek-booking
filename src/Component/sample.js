import {useParams} from 'react-router-dom';

function Sample(){
    let { id } = useParams();
    return (
         
        <h1>Hell {id}</h1>

    )
}
export default Sample;