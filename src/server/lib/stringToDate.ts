import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import "dayjs/locale/id";
dayjs.extend(customParseFormat);

export function parseTanggalID( value: string ): Date | null {
   if (!value) return null;

   const parsed = dayjs(value, "DD MMMM YYYY", "id", true);
   return parsed.isValid() ? parsed.toDate() : null;
}
