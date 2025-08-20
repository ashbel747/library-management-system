import { useDispatch, useSelector } from 'react-redux'
import {Modal} from '../../../../components'
import './LoginRegisterModal.css'
import type { appDispatch, RootState } from '../../../../redux/ReduxStore'
import { setDisplayLogin } from '../../../../redux/slices/ModalSlice'
import { useEffect, useState } from 'react'
import { LoginForm } from '../LoginForm/LoginForm'

export const LoginRegisterModal:React.FC = () => {
    const authState = useSelector((state:RootState) => state.authentication);
    const dispatch:appDispatch = useDispatch();

    const [login, setLogin] = useState<boolean>(true);
    
    const closeModal = () => {
        dispatch(setDisplayLogin(false));
    }

    const toggleLogin = () => {
        setLogin(!login);
    }

    useEffect(() => {
        if(authState.loggedInUser){
            closeModal();
        }
        
        return (()=> {
            if(authState.loggedInUser){
                localStorage.setItem('userId', authState.loggedInUser._id);
            }
        })
    }, [authState.loggedInUser ])

    return(
        <Modal 
            content={login? <LoginForm toggleRegister={toggleLogin} />: <></>}
            toggleModal={closeModal}
        />
    )
}