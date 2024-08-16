import { DeleteIcon } from "@blueprint/frontend/components/icons/icons"
import { INote } from "@shared/interfaces/ticketinterface"
import { themeColors } from "constants/colorCodes"

export default function NoteBox({note}: {note: INote}) {
  return (
    <div className='border p-4'>
        <p className="text-sm mb-2 font-bold">Created by {note?.creator?.email}</p>
        <p className="text-sm" style={{ color: themeColors?.color707070}} dangerouslySetInnerHTML={{__html: note?.noteHtml || ''}} />
        <div className="flex justify-between text-sm mt-2">
            <span>
                {new Intl.DateTimeFormat('de-DE',
                    {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                    }
                ).format(new Date(note?.createdAt))}
            </span>
            <DeleteIcon className="w-4" color={themeColors?.colorD91A32} />
        </div>
    </div>
  )
}
