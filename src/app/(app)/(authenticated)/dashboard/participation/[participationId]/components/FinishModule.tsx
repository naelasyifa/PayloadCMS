import { Course, Participation } from '@/payload-types'
import { useState } from 'react'
import NextButton from './NextButton'
import axios from 'axios'

export default function FinishModule({ participation }: { participation: Participation }) {
  const [loading, setLoading] = useState(false)
  const [fileUrl, setFileUrl] = useState<string | null>(null)

  async function handleDownload() {
    setLoading(true)
    try {
      let course: Course = participation.course as Course
      let response = await axios.get(`/printCertificate/${participation.id}`)
      //responseType: "arraybuffer"
      setFileUrl(response.data.fileUrl)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  //const blob = new Blob([response.data], { type: "application/pdf" });

  //         const url = window.URL.createObjectURL(blob);
  //         const link = document.createElement("a");
  //         link.href = url;
  //         link.setAttribute("download", Certificate-${course.title}.pdf);
  //         document.body.appendChild(link);
  //         link.click();
  //     } catch(err){
  //         console.error(err)
  //     } finally {
  //         setLoading(false)
  //     }
  // }

  return (
    <div className="w-full flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Congratulations!</h1>
      <p className="text-gray-400">You have completed the course.</p>

      {!fileUrl ? (
        <NextButton loading={loading} text="Download Certificate" onClick={handleDownload} />
      ) : (
        <a
          href={fileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-teal-500 text-grey-400 font-semibold text-center"
          download
        >
          Download Certificate
        </a>
      )}
    </div>
  )
}
