import React,{useEffect, useState} from 'react'
import MainSecondComponent from "./MainSecondComponent";
import MainThirdComponent from "./MainThirdComponent";
import FileDashboard from "./FileDashboard";
import SpaceContainer from './SpaceContainer';
import useFetchFIleData from '../utils/useFetchFIleData';
import { useDispatch, useSelector } from 'react-redux';
import { setFileData } from '../redux/fileSlice';

const Wrapper = () => {
  const {userData} = useSelector(state => state.auth)
    const [view,setView] = useState(true)
    const [fileInfo,fetchFileData] = useFetchFIleData(userData.id)
    const dispatch = useDispatch()

    useEffect(()=>{
      fetchFileData()
    },[view])

    useEffect(()=>{
      dispatch(setFileData({fileData : fileInfo}))
    },[fileInfo])
  return (
    <div>
        <MainSecondComponent />
        <MainThirdComponent setView = {setView}/>
        <FileDashboard  view = {view}/>
        <SpaceContainer />
    </div>
  )
}

export default Wrapper