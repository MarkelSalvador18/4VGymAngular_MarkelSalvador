import { ActivitiyTypeModel } from "./ActivityTypeModel";
import { MonitorModel } from "./MonitorModel";

export class ActivityModel {

    constructor(
        public id: number,
        public activity_type: ActivitiyTypeModel,
        public monitores: MonitorModel[],
        public date_start: string,
        public date_end: string

    ) {}
}