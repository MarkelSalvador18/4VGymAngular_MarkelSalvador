export class ActivityNewModel {

    constructor(
        public id: number,
        public activity_type_id: number,
        public monitores_id: number[],
        public date_start: string,
        public date_end: string
    ) {}

}