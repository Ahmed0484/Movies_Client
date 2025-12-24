
import type Genre from "../../genres/models/genre.model";
import type Theater from "../../theaters/models/Theater.model";

export default interface MoviesPostGet {
    genres: Genre[];
    theaters: Theater[];
}