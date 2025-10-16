"use client";
import {
  useDeleteImageMutation,
  useGetUserByIdQuery,
  useAddTodoMutation,
} from "@/app/utils/TodoSlice";
import Link from "next/link";
import { useParams } from "next/navigation";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

export default function ById() {
  const { id } = useParams();
  const { data } = useGetUserByIdQuery(id);
  const [deleteImage] = useDeleteImageMutation();




  return (
    <>
      <h1 className="text-center text-[40px] mt-[10px] text-white">
        <em>
          <b>Info User</b>
        </em>
      </h1>

      

 

      <div className="shadow shadow-gray-700 rounded-2xl w-[700px] ml-[28.5%] mt-[20px] h-[430px] bg-gray-800 text-white">
        <div className="text-center">
          <h1 className="pt-[10px]">
            <b>{id}</b>
          </h1>


          <div className="ml-[-50px]">

            {data?.data?.images?.slice(0, 1).map((img: any) => (
              <div key={img.id}>
                <img
                  src={`http://37.27.29.18:8001/images/${img.imageName}`}
                  className="w-[600px] ml-[110px] pt-[20px] rounded-2xl h-[270px]"
                  alt="..."
                />

                <DeleteOutlineOutlinedIcon
                  onClick={() => deleteImage(img.id)}
                  sx={{
                    color: "gray",
                    marginLeft: "60px",
                    marginTop: "20px",
                    cursor: "pointer",
                  }}
                />
              </div>
            ))}
            
          </div>


          <h1 className="mt-[20px]">{data?.data?.name}</h1>
          <h1>{data?.data?.description}</h1>
        </div>
      </div>

      <Link href={"/"}>
        <h1 className="text-center mt-[50px] text-[red] shadow">НАЗАД</h1>
      </Link>
    </>
  );
}
