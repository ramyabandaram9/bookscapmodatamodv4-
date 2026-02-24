namespace bookscapm4.db;

entity GenderVH{
    key code : String(10);
    text :String;
}

entity AgeGroupVH{
    key code :String(10);
    text :String;
}
type allgender :String enum {
    Male = 'M';
    Female ='F'
}

type  booksageGroup :String enum {
    Kids = 'Kids';
    Adult = 'Adult';
}

entity Books{
    key ID :UUID;
    title :String(100);
    author :String(100);
    price:Decimal(10,2);
    publishedDate :DateTime;
    gender :allgender;
    ageGroup : booksageGroup;

    chapters :Composition of many Chapters on chapters.books = $self;
}

entity Chapters{
    key ID :UUID;
    title :String;
    pages:Integer;

    books :Association to Books
}