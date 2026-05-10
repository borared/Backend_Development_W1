import { Duration } from "./Duration.js";
/**
 * This class handle a single race time for a given participant and sport type
 */
export class RaceResult{

     /**
      * This store participant ID
      * @type{number}
      * @private
      */
     _participantId;

     /**
      * This store sport type
      * @type{string}
      * @private
      */
     _sportType;


     /**
      * This store duration of sport
      * @type{Duration}
      * @private
      */
     _duration;

     constructor(participantId, sportType, duration){
          this._participantId = participantId;
          this._sportType = sportType;
          this._duration = duration;
     }
}