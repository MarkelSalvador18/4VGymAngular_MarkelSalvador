export class ActivityNewModel {

    constructor(
        private id: number,
        private activity_type_id: number,
        private monitores_id: number[],
        private date_start: string,
        private date_end: string
    ) {}

}