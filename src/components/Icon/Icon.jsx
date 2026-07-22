import { lazy, Suspense } from 'react';
import ArrowLeft from './ArrowLeft.jsx';


const Icon = ({
  name,
  width = 20,
  height = 17,
}) => {
  const Icon = {
    arrowLeft: ArrowLeft,
  }[name || 'arrowLeft'];

  if(!Icon) {
    return null;
  }

  return (
    <Icon
      width={width}
      height={height}
    />
  )
}

export default Icon;
