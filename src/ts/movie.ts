import interfaceForMovie from "./interfaceForMovie";

export default class Movie implements interfaceForMovie {
     
    constructor(readonly name: string, readonly age: number,readonly country: string,readonly slogan: string,readonly genre: string,readonly time: string){
        this.name = name,
        this.age = age,
        this.country = country,
        this.slogan = slogan,
        this.genre = genre,
        this.time = time
    }

    get nameFilm():string{
        return this.name;
    }
    
    get ageFilm():number{
        return this.age;
    }

     get countryFilm():string{
        return this.country;
    }
    get sloganFilm():string{
        return this.slogan;
    }

    get genreFilm():string{
        return this.genre;
    }

    get timeFilm():string{
        return this.time;
    }
}

