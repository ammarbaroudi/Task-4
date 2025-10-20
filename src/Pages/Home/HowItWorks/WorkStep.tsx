
interface WorkStepProps {
  title: string;
  description: string;
  active?: boolean;
  img:any
  onClick:()=>void;
}

const WorkStep = ({ title, description,active,img,onClick }: WorkStepProps) => {
  return (
    <div  className={`work-step ${active ? "active" : ""}`}
    onClick={onClick}
    >
      <div className="img">
    {img}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default WorkStep;
