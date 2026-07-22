import './Skeleton.css';

const Skeleton = ({
  width = '21px',
  height = '17px'
}) => {
  return (
    <div
      style={{
        width: width,
        height: height,
      }}
      class="skeleton-rect"
    />
  );
};

export default Skeleton;
