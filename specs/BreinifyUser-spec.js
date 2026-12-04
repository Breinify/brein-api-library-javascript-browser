"use strict";

describe('BreinifyUser', function () {

    //noinspection JSUnresolvedFunction
    it('is available through Breinify', function () {

        //noinspection JSUnresolvedVariable
        var user = window['Breinify'].BreinifyUser;

        //noinspection JSUnresolvedFunction
        expect(typeof user).toBe('function');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(typeof user).toBe('function');
    });

    //noinspection JSUnresolvedFunction
    it('is constructable without any object', function (done) {

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        var user = new Breinify.BreinifyUser(null, function (user) {

            //noinspection JSUnresolvedVariable
            var a = Breinify.BreinifyUser.ATTRIBUTES;

            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            var all = user.all();

            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(all.additional.userAgent).toBe(navigator.userAgent);
            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(all.additional.url).toBe(window.location.href);

            done();
        });
    });

    //noinspection JSUnresolvedFunction
    it('is constructable with plain object', function () {

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        var user = new Breinify.BreinifyUser({
            'email': 'philipp.meisen@breinify.com'
        });

        //noinspection JSUnresolvedVariable
        var a = Breinify.BreinifyUser.ATTRIBUTES;

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user.get(a.EMAIL)).toBe('philipp.meisen@breinify.com');
    });

    //noinspection JSUnresolvedFunction
    it('is constructable by cloning', function () {

        //noinspection JSUnresolvedVariable
        var a = Breinify.BreinifyUser.ATTRIBUTES;

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        var user1 = new Breinify.BreinifyUser({
            'firstName': 'Philipp',
            'lastName': 'Meisen',
            'dateOfBirth': '01/20/1981'
        });
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        var user2 = new Breinify.BreinifyUser(user1);

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user1.get(a.FIRSTNAME)).toBe('Philipp');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user1.get(a.LASTNAME)).toBe('Meisen');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user1.get(a.DATEOFBIRTH)).toBe('01/20/1981');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user2.get(a.FIRSTNAME)).toBe(user1.get(a.FIRSTNAME));
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user2.get(a.LASTNAME)).toBe(user1.get(a.LASTNAME));
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(user2.get(a.DATEOFBIRTH)).toBe(user1.get(a.DATEOFBIRTH));
    });

    //noinspection JSUnresolvedFunction
    it('provides attributes', function () {

        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(typeof Breinify.BreinifyUser.ATTRIBUTES).toBe('object');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(Breinify.BreinifyUser.ATTRIBUTES.hasOwnProperty('EMAIL')).toBe(true);
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(Breinify.BreinifyUser.ATTRIBUTES.hasOwnProperty('FIRSTNAME')).toBe(true);
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(Breinify.BreinifyUser.ATTRIBUTES.LASTNAME).toBe('lastName');
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(Breinify.BreinifyUser.ATTRIBUTES.hasOwnProperty('MD5EMAIL')).toBe(false);
        expect(Breinify.BreinifyUser.ATTRIBUTES.hasOwnProperty('TWITTERID')).toBe(false);
        //noinspection JSUnresolvedFunction,JSUnresolvedVariable
        expect(Breinify.BreinifyUser.ATTRIBUTES.hasOwnProperty('UNKNOWN')).toBe(false);
    });

    it('keeps email updates without generating an MD5 identifier', function () {
        spyOn(Breinify.UTL, 'md5').and.callThrough();
        const user = new Breinify.BreinifyUser({email: 'first@example.com'});
        user.set('email', 'second@example.com');
        expect(user.get('email')).toBe('second@example.com');
        expect(user.all().hasOwnProperty('md5Email')).toBe(false);
        expect(Breinify.UTL.md5).not.toHaveBeenCalled();
        user.set('email', null);
        expect(user.get('email')).toBeNull();
        expect(user.all().hasOwnProperty('md5Email')).toBe(false);
    });

    it('drops retired fields from legacy input and direct setters', function () {
        const user = new Breinify.BreinifyUser({
            md5Email: 'legacy-hash', twitterId: 'legacy-twitter', email: 'user@example.com', userId: '123'
        });
        user.set('md5Email', 'replacement-hash');
        user.set('twitterId', 'replacement-twitter');
        expect(user.all().hasOwnProperty('md5Email')).toBe(false);
        expect(user.all().hasOwnProperty('twitterId')).toBe(false);
        expect(user.get('email')).toBe('user@example.com');
        expect(user.get('userId')).toBe('123');
    });

    it('drops retired fields when cloning a legacy user', function () {
        const oldUser = new Breinify.BreinifyUser({email: 'user@example.com'});
        oldUser.all().md5Email = 'legacy-hash';
        oldUser.all().twitterId = 'legacy-twitter';
        const user = new Breinify.BreinifyUser(oldUser);
        expect(user.all().hasOwnProperty('md5Email')).toBe(false);
        expect(user.all().hasOwnProperty('twitterId')).toBe(false);
        expect(user.get('email')).toBe('user@example.com');
    });

    //noinspection JSUnresolvedFunction
    it('handles additional values correctly', function (done) {

        //noinspection JSUnresolvedVariable
        new Breinify.BreinifyUser({
            'additional': {
                'userAgent': 'hidden'
            }
        }, function (user) {

            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(user.all().additional.userAgent).toBe('hidden');

            user.add('userAgent', navigator.userAgent);
            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(user.all().additional.userAgent).toBe(navigator.userAgent);
            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(user.all().additional.location).toBeUndefined();

            var loc = {
                'longitude': -37.866963,
                'latitude': 144.980615
            };
            user.add('location', loc);
            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(user.all().additional.userAgent).toBe(navigator.userAgent);
            //noinspection JSUnresolvedFunction,JSUnresolvedVariable
            expect(user.all().additional.location).toEqual(loc);

            done();
        });
    });
});