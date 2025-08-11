import { prop, required, email, propObject } from "@rxweb/reactive-form-validators";

export class VenueModel {
  @prop()
  @required()
  address1!: string;

  @prop()
  @required()
  city!: string;

  @prop()
  @required()
  state!: string;

  @prop()
  @required()
  postalZip!: string;

  @prop()
  @required()
  country!: string;

  @prop()
  @required()
  @email()
  email!: string;

  @prop()
  @required()
  latitude!: number;

  @prop()
  @required()
  longitude!: number;
}

export class EventFormModel {
  @prop()
  @required()
  title!: string;

  @prop()
  description?: string;

  @prop()
  @required()
  startDateTime!: Date;

  @prop()
  @required()
  endDateTime!: Date;

  @prop()
  @required()
  timezone!: string;

  @propObject(VenueModel)
  venue: VenueModel = new VenueModel();

  @prop()
  @required()
  primaryImageUrl!: string;

  @prop()
  @required()
  coverImageUrl!: string;

  @prop()
  isPublic: boolean = true;
}
