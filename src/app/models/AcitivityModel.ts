import { ActivitiyTypeModel } from "./ActivityTypeModel";
import { MonitorModel } from "./MonitorModel";

export class ActivityModel {

    constructor(
        private id: number,
        private activity_type: ActivitiyTypeModel,
        private monitores: MonitorModel[],
        private date_start: Date,
        private date_end: Date

    ) {}
}